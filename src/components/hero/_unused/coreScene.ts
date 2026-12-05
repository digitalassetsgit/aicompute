/* AI Compute hero scene. Original geometry: a faceted compute core with a lime heart,
   three tilted capacity rings and model nodes wired into the core.
   Motion rules: camera locked, no bobbing or pulsing. Optional very slow rotation of the object only. */
import * as THREE from "three"

export type CoreMotion = "rotate" | "static"

const TEAL = 0x00e7d5
const TEAL_D = 0x03a2a0
const LAV = 0xb79ef2
const PLUM = 0x3a2166

const LOGOS = [
  "/brand/providers/claude-color.svg",
  "/brand/providers/openai.svg",
  "/brand/providers/gemini-color.svg",
  "/brand/providers/deepseek-color.svg",
  "/brand/providers/mistral-color.svg",
  "/brand/providers/meta-color.svg",
  "/brand/providers/qwen-color.svg",
  "/brand/providers/grok.svg",
  "/brand/providers/kimi-color.svg",
  "/brand/providers/cohere-color.svg",
]

function logoTexture(src: string): Promise<THREE.Texture> {
  return new Promise((resolve) => {
    const size = 128
    const c = document.createElement("canvas")
    c.width = c.height = size
    const g = c.getContext("2d")!
    const r = 30
    g.fillStyle = "#F1EEF8"
    g.beginPath()
    g.roundRect(4, 4, size - 8, size - 8, r)
    g.fill()
    const tex = new THREE.CanvasTexture(c)
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 4
    const img = new Image()
    img.onload = () => {
      g.drawImage(img, 30, 30, size - 60, size - 60)
      tex.needsUpdate = true
      resolve(tex)
    }
    img.onerror = () => resolve(tex)
    img.src = src
  })
}

export function mountCoreScene(canvas: HTMLCanvasElement, opts: { motion: CoreMotion; onFirstFrame?: () => void }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100)
  camera.position.set(0, 3.4, 10.4)
  camera.lookAt(0, 0, 0)

  scene.add(new THREE.AmbientLight(0xd9ccff, 0.55))
  const key = new THREE.DirectionalLight(0xffffff, 1.6)
  key.position.set(4, 6, 6)
  scene.add(key)
  const rim = new THREE.PointLight(TEAL, 18, 20)
  rim.position.set(-4, 1, -3)
  scene.add(rim)
  const heart = new THREE.PointLight(LAV, 10, 5)
  scene.add(heart)

  /* Everything that may rotate lives in this group. The camera never moves. */
  const world = new THREE.Group()
  world.rotation.x = 0.12
  scene.add(world)

  // Compute core: faceted shell with teal edges and a lime heart (echoes the logo square)
  const shellGeo = new THREE.IcosahedronGeometry(1.25, 0)
  const shell = new THREE.Mesh(
    shellGeo,
    new THREE.MeshPhysicalMaterial({ color: PLUM, metalness: 0.1, roughness: 0.25, clearcoat: 1, flatShading: true, transparent: true, opacity: 0.38, depthWrite: false, side: THREE.DoubleSide }),
  )
  world.add(shell)
  world.add(new THREE.LineSegments(new THREE.EdgesGeometry(shellGeo), new THREE.LineBasicMaterial({ color: TEAL, transparent: true, opacity: 0.85 })))
  const cube = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.62, 0.62), new THREE.MeshStandardMaterial({ color: LAV, emissive: LAV, emissiveIntensity: 0.8, roughness: 0.35, toneMapped: false }))
  cube.rotation.set(0.5, 0.7, 0)
  world.add(cube)

  // Capacity rings, tilted
  const rings: { r: number; tilt: number; yaw: number }[] = [
    { r: 2.2, tilt: 1.15, yaw: 0.42 },
    { r: 3.0, tilt: 1.3, yaw: -0.32 },
    { r: 3.8, tilt: 1.42, yaw: 0.1 },
  ]
  const ringMat = new THREE.LineBasicMaterial({ color: 0x4a3470, transparent: true, opacity: 0.9 })
  const ringObjs = rings.map(({ r, tilt, yaw }) => {
    const pts = new THREE.EllipseCurve(0, 0, r, r, 0, Math.PI * 2).getPoints(160).map((p) => new THREE.Vector3(p.x, p.y, 0))
    const line = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), ringMat)
    const holder = new THREE.Group()
    holder.rotation.set(tilt, 0, yaw)
    holder.add(line)
    world.add(holder)
    return holder
  })

  // Model nodes on the rings, wired to the core
  const nodeGeo = new THREE.SphereGeometry(0.075, 16, 12)
  const nodeMat = new THREE.MeshStandardMaterial({ color: TEAL, emissive: TEAL_D, emissiveIntensity: 0.6 })
  const packetGeo = new THREE.BoxGeometry(0.07, 0.07, 0.07)
  const packetMat = new THREE.MeshStandardMaterial({ color: LAV, emissive: LAV, emissiveIntensity: 0.4 })
  const wire: number[] = []
  const logoAnchors: THREE.Vector3[] = []
  const tmp = new THREE.Vector3()
  const perRing = [5, 6, 8]
  ringObjs.forEach((holder, ri) => {
    const n = perRing[ri]
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + ri * 0.45
      const local = new THREE.Vector3(Math.cos(a) * rings[ri].r, Math.sin(a) * rings[ri].r, 0)
      const node = new THREE.Mesh(nodeGeo, nodeMat)
      node.position.copy(local)
      holder.add(node)
      holder.updateMatrixWorld(true)
      tmp.copy(local).applyMatrix4(holder.matrix)
      wire.push(0, 0, 0, tmp.x, tmp.y, tmp.z)
      // small static token packets along each wire
      for (const f of [0.6]) {
        const pk = new THREE.Mesh(packetGeo, packetMat)
        pk.position.copy(tmp).multiplyScalar(f)
        pk.rotation.set(a, a * 0.5, 0)
        world.add(pk)
      }
      if ((ri === 1 && i % 2 === 0) || (ri === 2 && i % 2 === 1) || (ri === 0 && i === 1)) logoAnchors.push(tmp.clone())
    }
  })
  const wireGeo = new THREE.BufferGeometry()
  wireGeo.setAttribute("position", new THREE.Float32BufferAttribute(wire, 3))
  world.add(new THREE.LineSegments(wireGeo, new THREE.LineBasicMaterial({ color: TEAL, transparent: true, opacity: 0.28 })))

  // Provider logo tiles as camera facing sprites at selected nodes
  const sprites: THREE.Sprite[] = []
  Promise.all(LOGOS.slice(0, logoAnchors.length).map(logoTexture)).then((texs) => {
    texs.forEach((t, i) => {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false }))
      s.scale.setScalar(0.48)
      s.position.copy(logoAnchors[i]).multiplyScalar(1.0)
      s.position.y += 0.28
      world.add(s)
      sprites.push(s)
    })
    render()
  })

  let w = 0
  let h = 0
  const resize = () => {
    const r = canvas.getBoundingClientRect()
    if (r.width === w && r.height === h) return
    w = r.width
    h = r.height
    renderer.setSize(w, h, false)
    camera.aspect = w / Math.max(h, 1)
    // keep the whole object in frame on narrow canvases without moving the camera position
    // fit the widest ring (about 4.45 units half width) to the canvas, camera position stays fixed
    camera.zoom = Math.min(1.3, (Math.tan((camera.fov / 2) * (Math.PI / 180)) * camera.position.length() * camera.aspect) / 4.45)
    camera.updateProjectionMatrix()
    render()
  }

  let first = true
  function render() {
    renderer.render(scene, camera)
    if (first) {
      first = false
      opts.onFirstFrame?.()
    }
  }

  const SPEED = 0.035 // radians per second, about three minutes per turn
  let raf = 0
  let last = 0
  let visible = true
  const loop = (t: number) => {
    raf = requestAnimationFrame(loop)
    if (!visible || document.hidden) {
      last = t
      return
    }
    const dt = last ? Math.min((t - last) / 1000, 0.1) : 0
    last = t
    world.rotation.y += SPEED * dt
    render()
  }

  const ro = new ResizeObserver(resize)
  ro.observe(canvas)
  const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
  io.observe(canvas)
  world.rotation.y = -0.35
  resize()
  if (opts.motion === "rotate") raf = requestAnimationFrame(loop)

  return () => {
    cancelAnimationFrame(raf)
    ro.disconnect()
    io.disconnect()
    sprites.forEach((s) => s.material.map?.dispose())
    scene.traverse((o) => {
      const m = o as THREE.Mesh
      m.geometry?.dispose?.()
      const mat = m.material as THREE.Material | THREE.Material[] | undefined
      if (Array.isArray(mat)) mat.forEach((x) => x.dispose())
      else mat?.dispose?.()
    })
    renderer.dispose()
  }
}
