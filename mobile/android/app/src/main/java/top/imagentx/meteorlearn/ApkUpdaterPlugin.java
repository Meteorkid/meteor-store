package top.imagentx.meteorlearn;

import android.app.DownloadManager;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.database.Cursor;
import android.net.Uri;
import android.os.Environment;

import androidx.core.content.ContextCompat;
import androidx.core.content.FileProvider;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import java.io.File;

/**
 * 应用内更新：下载新 APK 并拉起系统安装器。
 *
 * 为什么不用浏览器：把链接丢给系统浏览器也能装，但用户会被切走、还要在浏览器里再点一次下载，
 * 装完也回不到学习页。这里用 DownloadManager 在应用自己的外部目录里落盘，
 * 完成广播里用 FileProvider 把文件交给安装器，全程不离开应用。
 *
 * 安卓 8 起安装未知来源应用需要用户按应用授权（设置 → 安装未知应用 → Meteor 学习），
 * 这是系统行为，插件只负责把安装器叫起来；被拒绝时安装器自己会提示。
 */
@CapacitorPlugin(name = "ApkUpdater")
public class ApkUpdaterPlugin extends Plugin {

    private long downloadId = -1L;
    private String fileName = "meteor-learn-update.apk";
    private BroadcastReceiver receiver;

    @PluginMethod
    public void downloadAndInstall(PluginCall call) {
        String url = call.getString("url");
        if (url == null || !url.startsWith("https://")) {
            call.reject("url must be https");
            return;
        }
        String requested = call.getString("fileName", "meteor-learn-update.apk");
        if (requested != null && requested.endsWith(".apk")) {
            fileName = requested.replaceAll("[^A-Za-z0-9._-]", "_");
        }

        try {
            File dir = getContext().getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS);
            if (dir == null) {
                call.reject("no external files dir");
                return;
            }
            File target = new File(dir, fileName);
            if (target.exists() && !target.delete()) {
                call.reject("cannot replace previous package");
                return;
            }

            DownloadManager manager = (DownloadManager) getContext().getSystemService(Context.DOWNLOAD_SERVICE);
            if (manager == null) {
                call.reject("download manager unavailable");
                return;
            }
            DownloadManager.Request request = new DownloadManager.Request(Uri.parse(url));
            request.setTitle("Meteor 学习");
            request.setDescription(fileName);
            request.setMimeType("application/vnd.android.package-archive");
            request.setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED);
            request.setDestinationInExternalFilesDir(getContext(), Environment.DIRECTORY_DOWNLOADS, fileName);

            downloadId = manager.enqueue(request);
            registerReceiver();

            JSObject result = new JSObject();
            result.put("started", true);
            call.resolve(result);
        } catch (Exception error) {
            call.reject("download failed: " + error.getMessage());
        }
    }

    private void registerReceiver() {
        if (receiver != null) return;
        receiver = new BroadcastReceiver() {
            @Override
            public void onReceive(Context context, Intent intent) {
                if (intent == null || !DownloadManager.ACTION_DOWNLOAD_COMPLETE.equals(intent.getAction())) return;
                long finished = intent.getLongExtra(DownloadManager.EXTRA_DOWNLOAD_ID, -1L);
                if (finished != downloadId) return;
                installDownloaded();
            }
        };
        ContextCompat.registerReceiver(
            getContext(),
            receiver,
            new IntentFilter(DownloadManager.ACTION_DOWNLOAD_COMPLETE),
            ContextCompat.RECEIVER_EXPORTED
        );
    }

    /** 下载完成 → 校验状态 → FileProvider 交给系统安装器。 */
    private void installDownloaded() {
        try {
            DownloadManager manager = (DownloadManager) getContext().getSystemService(Context.DOWNLOAD_SERVICE);
            boolean succeeded = false;
            if (manager != null) {
                try (Cursor cursor = manager.query(new DownloadManager.Query().setFilterById(downloadId))) {
                    if (cursor != null && cursor.moveToFirst()) {
                        int status = cursor.getInt(cursor.getColumnIndexOrThrow(DownloadManager.COLUMN_STATUS));
                        succeeded = status == DownloadManager.STATUS_SUCCESSFUL;
                    }
                }
            }
            if (!succeeded) {
                notifyListeners("downloadFailed", new JSObject());
                return;
            }

            File dir = getContext().getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS);
            File apk = new File(dir, fileName);
            if (!apk.exists() || apk.length() <= 0) {
                notifyListeners("downloadFailed", new JSObject());
                return;
            }

            Uri uri = FileProvider.getUriForFile(
                getContext(),
                getContext().getPackageName() + ".fileprovider",
                apk
            );
            Intent install = new Intent(Intent.ACTION_VIEW);
            install.setDataAndType(uri, "application/vnd.android.package-archive");
            install.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
            getContext().startActivity(install);
        } catch (Exception error) {
            notifyListeners("downloadFailed", new JSObject());
        }
    }

    @Override
    protected void handleOnDestroy() {
        if (receiver != null) {
            try {
                getContext().unregisterReceiver(receiver);
            } catch (IllegalArgumentException ignored) {
                // 已经解绑过就不重复报错
            }
            receiver = null;
        }
        super.handleOnDestroy();
    }
}
