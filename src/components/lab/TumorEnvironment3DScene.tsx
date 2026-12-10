import { useEffect, useRef, useState, type PointerEvent, type WheelEvent } from 'react'
import * as THREE from 'three'
import type { SpatialLayerId, TumorEnvironmentLayer } from '../../types/content'

interface TumorEnvironment3DSceneProps {
  layers: TumorEnvironmentLayer[]
  visibleLayerIds: SpatialLayerId[]
  selectedLayerId: SpatialLayerId
  showLabels: boolean
  yaw: number
  pitch: number
  zoom: number
  reducedMotion: boolean
  onOrbitChange: (yaw: number, pitch: number) => void
  onZoomChange: (zoom: number) => void
  onSelectLayer: (layerId: SpatialLayerId) => void
  onWebGLError: (reason: string) => void
}

interface ProjectedLabel {
  id: SpatialLayerId
  shortLabel: string
  xPct: number
  yPct: number
}

const LAYER_ANCHORS_3D: Record<SpatialLayerId, [number, number, number]> = {
  'conducto-basal': [-1.85, 0.25, 0.1],
  'nidos-tumorales': [0.35, 0.3, 0.2],
  'estroma-extracelular': [-0.3, -1.25, 0.45],
  microvasculatura: [1.95, 0.75, -0.35],
  'infiltrado-inmune': [1.35, -0.85, 0.95],
}

export default function TumorEnvironment3DScene({
  layers,
  visibleLayerIds,
  selectedLayerId,
  showLabels,
  yaw,
  pitch,
  zoom,
  reducedMotion,
  onOrbitChange,
  onZoomChange,
  onSelectLayer,
  onWebGLError,
}: TumorEnvironment3DSceneProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const sceneObjectsRef = useRef<{
    renderer: THREE.WebGLRenderer
    scene: THREE.Scene
    camera: THREE.PerspectiveCamera
    rootGroup: THREE.Group
    groupsByLayer: Record<SpatialLayerId, THREE.Group>
  } | null>(null)

  const [projectedLabels, setProjectedLabels] = useState<ProjectedLabel[]>([])
  const dragRef = useRef<{ active: boolean; x: number; y: number }>({
    active: false,
    x: 0,
    y: 0,
  })

  const updateLabelsAndRender = () => {
    const ctx = sceneObjectsRef.current
    if (!ctx) return
    const { renderer, scene, camera, rootGroup } = ctx

    rootGroup.rotation.y = yaw
    rootGroup.rotation.x = pitch
    camera.position.set(0, 0.3, 6.4 / zoom)
    camera.lookAt(0, 0, 0)
    rootGroup.updateMatrixWorld(true)

    renderer.render(scene, camera)

    const nextLabels: ProjectedLabel[] = []
    for (const layer of layers) {
      if (!visibleLayerIds.includes(layer.id)) continue
      const anchor = LAYER_ANCHORS_3D[layer.id]
      const vec = new THREE.Vector3(anchor[0], anchor[1], anchor[2])
      vec.applyMatrix4(rootGroup.matrixWorld)
      vec.project(camera)
      const xPct = (vec.x * 0.5 + 0.5) * 100
      const yPct = (-vec.y * 0.5 + 0.5) * 100
      if (xPct >= 4 && xPct <= 96 && yPct >= 6 && yPct <= 94) {
        nextLabels.push({
          id: layer.id,
          shortLabel: layer.shortLabel,
          xPct,
          yPct,
        })
      }
    }
    setProjectedLabels(nextLabels)
  }

  useEffect(() => {
    const mount = containerRef.current
    if (!mount) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    } catch {
      onWebGLError('WebGL no disponible en este navegador o dispositivo.')
      return
    }

    const width = mount.clientWidth || 640
    const height = mount.clientHeight || 430
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(width, height)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 50)
    camera.position.set(0, 0.3, 6.4)

    const ambient = new THREE.AmbientLight(0xfff8ef, 1.35)
    scene.add(ambient)
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.5)
    keyLight.position.set(4, 6, 5)
    scene.add(keyLight)
    const rimLight = new THREE.DirectionalLight(0xf3d4da, 0.7)
    rimLight.position.set(-4, -3, -3)
    scene.add(rimLight)

    const rootGroup = new THREE.Group()
    scene.add(rootGroup)

    // 1. Conducto sano y membrana basal (cilindro translúcido con anillo epitelial)
    const ductGroup = new THREE.Group()
    const basementMat = new THREE.MeshPhysicalMaterial({
      color: 0x4e7a66,
      roughness: 0.45,
      transparent: true,
      opacity: 0.55,
      side: THREE.DoubleSide,
    })
    const ductTube = new THREE.Mesh(
      new THREE.CylinderGeometry(0.75, 0.75, 2.7, 28, 1, true),
      basementMat
    )
    ductTube.rotation.z = Math.PI * 0.08
    ductTube.position.set(-1.85, 0.1, 0)
    ductGroup.add(ductTube)

    const epithMat = new THREE.MeshStandardMaterial({
      color: 0x6ea189,
      roughness: 0.4,
    })
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2
      const cell = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 14), epithMat)
      cell.position.set(
        -1.85 + Math.cos(a) * 0.56,
        0.2 + Math.sin(a) * 0.56,
        (i % 3 - 1) * 0.38
      )
      ductGroup.add(cell)
    }
    rootGroup.add(ductGroup)

    // 2. Nidos de células tumorales infiltrantes
    const tumorGroup = new THREE.Group()
    const tumorMat = new THREE.MeshStandardMaterial({
      color: 0x8e2438,
      roughness: 0.35,
      metalness: 0.06,
    })
    const tumorPositions: [number, number, number, number][] = [
      [-0.55, 0.25, 0.15, 0.38],
      [0.05, 0.45, 0.22, 0.48],
      [0.52, 0.15, -0.08, 0.44],
      [0.25, -0.25, 0.38, 0.4],
      [0.78, 0.42, 0.3, 0.36],
      [-0.12, 0.02, -0.28, 0.39],
      [0.45, -0.35, -0.2, 0.34],
    ]
    for (const [x, y, z, r] of tumorPositions) {
      const mesh = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 2), tumorMat)
      mesh.position.set(x, y, z)
      tumorGroup.add(mesh)
    }
    rootGroup.add(tumorGroup)

    // 3. Estroma y matriz extracelular (fibras curvas de colágeno)
    const stromaGroup = new THREE.Group()
    const stromaMat = new THREE.MeshStandardMaterial({
      color: 0xc29b61,
      roughness: 0.65,
      transparent: true,
      opacity: 0.78,
    })
    const fiberCurves = [
      [
        new THREE.Vector3(-2.4, -1.2, 0.6),
        new THREE.Vector3(-0.4, -0.95, 0.3),
        new THREE.Vector3(1.8, -1.3, 0.5),
      ],
      [
        new THREE.Vector3(-2.1, -1.45, -0.4),
        new THREE.Vector3(0.1, -1.1, -0.2),
        new THREE.Vector3(2.2, -1.35, -0.5),
      ],
      [
        new THREE.Vector3(-1.2, 1.25, -0.5),
        new THREE.Vector3(0.3, 1.05, -0.3),
        new THREE.Vector3(1.9, 1.3, -0.1),
      ],
    ]
    for (const pts of fiberCurves) {
      const curve = new THREE.CatmullRomCurve3(pts)
      const geom = new THREE.TubeGeometry(curve, 28, 0.06, 10, false)
      stromaGroup.add(new THREE.Mesh(geom, stromaMat))
    }
    rootGroup.add(stromaGroup)

    // 4. Red microvascular y linfática
    const vesselGroup = new THREE.Group()
    const vesselMat = new THREE.MeshStandardMaterial({
      color: 0xb84a39,
      roughness: 0.32,
    })
    const mainVesselCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(2.5, 1.45, -0.5),
      new THREE.Vector3(1.85, 0.65, -0.25),
      new THREE.Vector3(1.15, 0.25, 0.05),
      new THREE.Vector3(2.15, -0.95, -0.35),
    ])
    vesselGroup.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(mainVesselCurve, 36, 0.12, 14, false),
        vesselMat
      )
    )
    const branchCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(1.65, 0.5, -0.18),
      new THREE.Vector3(1.05, 0.42, 0.18),
      new THREE.Vector3(0.68, 0.28, 0.24),
    ])
    vesselGroup.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(branchCurve, 20, 0.065, 10, false),
        vesselMat
      )
    )
    rootGroup.add(vesselGroup)

    // 5. Infiltrado inmunitario (linfocitos T)
    const immuneGroup = new THREE.Group()
    const immuneMat = new THREE.MeshStandardMaterial({
      color: 0x2e6b7e,
      roughness: 0.3,
    })
    const immuneCoords: [number, number, number][] = [
      [1.2, -0.65, 0.85],
      [1.48, -0.92, 0.72],
      [0.95, -0.82, 0.55],
      [1.28, -0.3, 0.78],
      [0.85, 0.75, 0.65],
      [-0.65, -0.55, 0.75],
    ]
    for (const [x, y, z] of immuneCoords) {
      const tCell = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 16), immuneMat)
      tCell.position.set(x, y, z)
      immuneGroup.add(tCell)
    }
    rootGroup.add(immuneGroup)

    mount.innerHTML = ''
    mount.appendChild(renderer.domElement)

    sceneObjectsRef.current = {
      renderer,
      scene,
      camera,
      rootGroup,
      groupsByLayer: {
        'conducto-basal': ductGroup,
        'nidos-tumorales': tumorGroup,
        'estroma-extracelular': stromaGroup,
        microvasculatura: vesselGroup,
        'infiltrado-inmune': immuneGroup,
      },
    }

    const handleResize = () => {
      if (!mount || !sceneObjectsRef.current) return
      const w = mount.clientWidth || 640
      const h = mount.clientHeight || 430
      sceneObjectsRef.current.camera.aspect = w / h
      sceneObjectsRef.current.camera.updateProjectionMatrix()
      sceneObjectsRef.current.renderer.setSize(w, h)
      updateLabelsAndRender()
    }

    window.addEventListener('resize', handleResize)
    updateLabelsAndRender()

    return () => {
      window.removeEventListener('resize', handleResize)
      renderer.dispose()
      sceneObjectsRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const ctx = sceneObjectsRef.current
    if (!ctx) return
    for (const [layerId, grp] of Object.entries(ctx.groupsByLayer) as [
      SpatialLayerId,
      THREE.Group,
    ][]) {
      grp.visible = visibleLayerIds.includes(layerId)
      const scale = layerId === selectedLayerId && !reducedMotion ? 1.05 : 1
      grp.scale.setScalar(scale)
    }
    updateLabelsAndRender()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visibleLayerIds, selectedLayerId, yaw, pitch, zoom, reducedMotion])

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return
    e.currentTarget.setPointerCapture(e.pointerId)
    dragRef.current = { active: true, x: e.clientX, y: e.clientY }
  }

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return
    const dx = e.clientX - dragRef.current.x
    const dy = e.clientY - dragRef.current.y
    dragRef.current = { active: true, x: e.clientX, y: e.clientY }
    const nextYaw = yaw + dx * 0.009
    const nextPitch = Math.max(-1.05, Math.min(1.05, pitch + dy * 0.008))
    onOrbitChange(nextYaw, nextPitch)
  }

  const handlePointerUp = () => {
    dragRef.current.active = false
  }

  const handleWheel = (e: WheelEvent<HTMLDivElement>) => {
    e.preventDefault()
    const nextZoom = Math.min(2.1, Math.max(0.7, zoom + (e.deltaY < 0 ? 0.12 : -0.12)))
    onZoomChange(nextZoom)
  }

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        aspectRatio: '16 / 11',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border-strong)',
        background:
          'radial-gradient(circle at 50% 42%, #262220 0%, #151312 100%)',
        overflow: 'hidden',
        touchAction: 'none',
        cursor: 'grab',
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onWheel={handleWheel}
      role="application"
      aria-label="Visor 3D interactivo de tejido y microambiente tumoral. Arrastra para rotar o usa los botones de rotación y capas."
    >
      <div
        ref={containerRef}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
      />

      {showLabels &&
        projectedLabels.map((lbl) => {
          const isSelected = lbl.id === selectedLayerId
          return (
            <button
              key={lbl.id}
              type="button"
              onClick={() => onSelectLayer(lbl.id)}
              aria-pressed={isSelected}
              style={{
                position: 'absolute',
                left: `${lbl.xPct}%`,
                top: `${lbl.yPct}%`,
                transform: 'translate(-50%, -50%)',
                minHeight: '38px',
                padding: '0.28rem 0.65rem',
                borderRadius: '999px',
                border: isSelected
                  ? '2px solid #FCFBF7'
                  : '1px solid rgba(252,251,247,0.7)',
                background: isSelected
                  ? '#7C1D2E'
                  : 'rgba(20, 18, 17, 0.82)',
                color: '#FCFBF7',
                fontSize: '0.76rem',
                fontWeight: 600,
                cursor: 'pointer',
                zIndex: isSelected ? 10 : 5,
                boxShadow: '0 3px 10px rgba(0,0,0,0.4)',
                whiteSpace: 'nowrap',
              }}
            >
              {lbl.shortLabel}
            </button>
          )
        })}
    </div>
  )
}
