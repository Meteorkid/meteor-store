// @ts-nocheck
/* eslint-disable */
import { useEffect } from 'react'
import { useLoader } from '@react-three/fiber'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js'
import {
  clearModelLoad,
  finishModelLoad,
  inferModelModeFromPath,
  updateModelLoadProgress,
} from './modelLoadState'

export const DEFAULT_MODEL_BASE = '/apps/skeleton-anatomy/models'

export const MODEL_FILENAMES = {
  ct: 'ct_derived_human_skeleton.glb',
  bp3d: 'bp3d_skeleton_242.glb',
  male: 'anatomy-male.glb',
  female: 'anatomy-female.glb',
}

// 兼容既有静态引用，实际运行时优先走 getModelPath()
export const MODEL_PATHS = {
  ct: `${DEFAULT_MODEL_BASE}/${MODEL_FILENAMES.ct}`,
  bp3d: `${DEFAULT_MODEL_BASE}/${MODEL_FILENAMES.bp3d}`,
  male: `${DEFAULT_MODEL_BASE}/${MODEL_FILENAMES.male}`,
  female: `${DEFAULT_MODEL_BASE}/${MODEL_FILENAMES.female}`,
}

let activeModelBase = DEFAULT_MODEL_BASE
const fallbackModes = new Set()

function normalizeModelBaseUrl(baseUrl) {
  const cleaned = String(baseUrl || '').trim().replace(/\/+$/, '')
  if (!cleaned) return DEFAULT_MODEL_BASE
  if (cleaned.startsWith('/') && !cleaned.startsWith('//')) return cleaned
  try {
    const parsed = new URL(cleaned)
    if (parsed.protocol === 'https:') {
      return `${parsed.origin}${parsed.pathname}`.replace(/\/+$/, '')
    }
  } catch {
    // 非法地址回落到同源默认目录
  }
  return DEFAULT_MODEL_BASE
}

export function configureModelBaseUrl(baseUrl) {
  const next = normalizeModelBaseUrl(baseUrl)
  if (next === activeModelBase) return activeModelBase
  activeModelBase = next
  fallbackModes.clear()
  return activeModelBase
}

export function getFallbackModelPath(modelMode) {
  const filename = MODEL_FILENAMES[modelMode] || MODEL_FILENAMES.ct
  return `${DEFAULT_MODEL_BASE}/${filename}`
}

export function getModelPath(modelMode) {
  const mode = MODEL_FILENAMES[modelMode] ? modelMode : 'ct'
  if (fallbackModes.has(mode)) {
    return getFallbackModelPath(mode)
  }
  return `${activeModelBase}/${MODEL_FILENAMES[mode]}`
}

export function isCrossOriginModelPath(path) {
  return /^https:\/\//i.test(String(path || ''))
}

export function activateModelFallback(modelMode) {
  const mode = MODEL_FILENAMES[modelMode] ? modelMode : 'ct'
  if (activeModelBase === DEFAULT_MODEL_BASE || fallbackModes.has(mode)) {
    return false
  }
  fallbackModes.add(mode)
  return true
}

function configureMeshopt(loader) {
  loader.setCrossOrigin('anonymous')
  loader.setMeshoptDecoder(MeshoptDecoder)
}

export function clearModelGltf(path) {
  if (!path) return
  clearModelLoad(path)
  try {
    useLoader.clear(GLTFLoader, path)
  } catch {
    // 忽略尚未写入缓存的键清理
  }
}

export function useModelGltf(path) {
  const modelMode = inferModelModeFromPath(path)
  const gltf = useLoader(
    GLTFLoader,
    path,
    configureMeshopt,
    (event) => {
      updateModelLoadProgress(path, modelMode, event?.loaded || 0, event?.total || 0)
    },
  )

  useEffect(() => {
    finishModelLoad(path)
  }, [path, gltf])

  return gltf
}
