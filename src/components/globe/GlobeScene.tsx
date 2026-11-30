'use client'

import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { ports, routes } from './config'
import styles from './ShippingGlobe.module.css'

function position(lat: number, lon: number, radius = 1) {
  const a = THREE.MathUtils.degToRad(lat)
  const b = THREE.MathUtils.degToRad(lon)
  return new THREE.Vector3(
    Math.cos(a) * Math.sin(b),
    Math.sin(a),
    Math.cos(a) * Math.cos(b),
  ).multiplyScalar(radius)
}

export default function GlobeScene() {
  const host = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const element = host.current
    if (!element) return
    const abort = new AbortController()
    let dispose = () => {}

    async function setup() {
      if (!element) return
      let dots: number[][]
      try {
        const response = await fetch('/data/land-dots.json', { signal: abort.signal })
        if (!response.ok) throw new Error('Globe land data unavailable')
        dots = await response.json()
      } catch (error) {
        // Unmounting (or Strict Mode's mount/unmount/mount) cancels the request on purpose.
        if (abort.signal.aborted) return
        throw error
      }
      if (abort.signal.aborted) return
      const canvas = document.createElement('canvas')
      const webgl = canvas.getContext('webgl2', { alpha: true, antialias: true })
      if (!webgl) return
      const renderer = new THREE.WebGLRenderer({
        canvas,
        context: webgl,
        alpha: true,
        antialias: true,
        powerPreference: 'low-power',
      })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 20)
      camera.position.z = 4.3
      const globe = new THREE.Group()
      globe.rotation.set(-0.18, THREE.MathUtils.degToRad(-125), 0)
      scene.add(globe, new THREE.AmbientLight(0xffffff, 2))
      const light = new THREE.DirectionalLight(0xffffff, 2)
      light.position.set(-3, 4, 5)
      scene.add(light)
      const surface = new THREE.Mesh(
        new THREE.SphereGeometry(0.996, 64, 48),
        new THREE.MeshPhongMaterial({
          color: '#edf3f4',
          transparent: true,
          opacity: 0.97,
          shininess: 12,
        }),
      )
      globe.add(surface)
      const sprite = document.createElement('canvas')
      sprite.width = sprite.height = 32
      const context = sprite.getContext('2d')!
      context.fillStyle = '#fff'
      context.beginPath()
      context.arc(16, 16, 15, 0, Math.PI * 2)
      context.fill()
      const texture = new THREE.CanvasTexture(sprite)
      const geometry = new THREE.BufferGeometry().setFromPoints(
        dots.map(([lat, lon]) => position(lat, lon, 1.003)),
      )
      globe.add(
        new THREE.Points(
          geometry,
          new THREE.PointsMaterial({ color: '#183952', size: 0.013, map: texture, alphaTest: 0.5 }),
        ),
      )
      const gridMaterial = new THREE.LineBasicMaterial({
        color: '#b8cbd5',
        transparent: true,
        opacity: 0.38,
      })
      for (let lat = -60; lat <= 60; lat += 30) {
        globe.add(
          new THREE.Line(
            new THREE.BufferGeometry().setFromPoints(
              Array.from({ length: 181 }, (_, i) => position(lat, i * 2, 1)),
            ),
            gridMaterial,
          ),
        )
      }
      for (let lon = 0; lon < 180; lon += 30) {
        const points = Array.from({ length: 181 }, (_, i) => {
          const a = (i * Math.PI) / 90
          return new THREE.Vector3(
            Math.cos(a) * Math.sin((lon * Math.PI) / 180),
            Math.sin(a),
            Math.cos(a) * Math.cos((lon * Math.PI) / 180),
          )
        })
        globe.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), gridMaterial))
      }
      const markerMaterial = new THREE.MeshBasicMaterial({ color: '#ef7724' })
      const markerGeometry = new THREE.SphereGeometry(0.016, 12, 8)
      const markers = ports.map((port) => {
        const marker = new THREE.Mesh(markerGeometry, markerMaterial)
        marker.position.copy(position(port.lat, port.lon, 1.012))
        globe.add(marker)
        const ring = new THREE.Mesh(
          new THREE.RingGeometry(0.023, 0.027, 32),
          new THREE.MeshBasicMaterial({
            color: '#ef7724',
            transparent: true,
            opacity: 0.6,
            side: THREE.DoubleSide,
          }),
        )
        ring.position.copy(position(port.lat, port.lon, 1.015))
        ring.quaternion.setFromUnitVectors(
          new THREE.Vector3(0, 0, 1),
          marker.position.clone().normalize(),
        )
        globe.add(ring)
        return { marker, ring }
      })
      const compact = window.matchMedia('(max-width: 600px)').matches
      const paths = routes.map(([from, to], index) => {
        const start = position(ports[from].lat, ports[from].lon)
        const end = position(ports[to].lat, ports[to].lon)
        const points = Array.from({ length: 65 }, (_, i) =>
          start
            .clone()
            .lerp(end, i / 64)
            .normalize()
            .multiplyScalar(1.012 + Math.sin((i / 64) * Math.PI) * 0.17),
        )
        const curve = new THREE.CatmullRomCurve3(points)
        globe.add(
          new THREE.Line(
            new THREE.BufferGeometry().setFromPoints(points),
            new THREE.LineBasicMaterial({ color: '#ef7724', transparent: true, opacity: 0.65 }),
          ),
        )
        const particles = Array.from({ length: compact ? 1 : 2 }, () => {
          const particle = new THREE.Mesh(new THREE.SphereGeometry(0.01, 8, 6), markerMaterial)
          globe.add(particle)
          return particle
        })
        return { curve, particles, index }
      })
      element.appendChild(renderer.domElement)
      renderer.domElement.setAttribute('aria-hidden', 'true')
      const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
      let visible = false
      let dragging = false
      let lastX = 0
      let lastY = 0
      let inactiveUntil = 0
      let lastFrame = 0
      let elapsed = 0
      let velocity = 0
      let pointer = -1

      const render = () => renderer.render(scene, camera)
      const frame = (time: number) => {
        const delta = Math.min((time - lastFrame) / 1000 || 0, 0.05)
        lastFrame = time
        elapsed += delta
        velocity = THREE.MathUtils.damp(
          velocity,
          dragging || time < inactiveUntil ? 0 : 0.035,
          3,
          delta,
        )
        globe.rotation.y += velocity * delta
        markers.forEach(({ ring }, i) => {
          const phase = (elapsed * 0.45 + i / 6) % 1
          ring.scale.setScalar(1 + phase * 1.5)
          ring.material.opacity = (1 - phase) * 0.55
        })
        paths.forEach(({ curve, particles, index }) =>
          particles.forEach((particle, i) =>
            particle.position.copy(curve.getPoint((elapsed * 0.11 + i / 2 + index / 6) % 1)),
          ),
        )
        render()
      }
      const playback = () => {
        renderer.setAnimationLoop(null)
        lastFrame = 0
        if (visible && !document.hidden && !motion.matches) renderer.setAnimationLoop(frame)
        else if (visible) {
          paths.forEach(({ curve, particles }) =>
            particles.forEach((particle, i) =>
              particle.position.copy(curve.getPoint(0.3 + i * 0.35)),
            ),
          )
          render()
        }
      }
      const resize = new ResizeObserver(() => {
        const width = element.clientWidth
        const height = element.clientHeight
        renderer.setSize(width, height)
        camera.aspect = width / height
        camera.updateProjectionMatrix()
        render()
      })
      resize.observe(element)
      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting
        playback()
      })
      observer.observe(element)
      const down = (event: PointerEvent) => {
        pointer = event.pointerId
        dragging = true
        velocity = 0
        lastX = event.clientX
        lastY = event.clientY
        inactiveUntil = performance.now() + 2500
        if (event.pointerType === 'mouse') element.setPointerCapture(pointer)
      }
      const move = (event: PointerEvent) => {
        if (dragging && event.pointerId === pointer) {
          const dx = event.clientX - lastX
          const dy = event.clientY - lastY
          globe.rotation.y += dx * 0.005
          if (event.pointerType === 'mouse')
            globe.rotation.x = THREE.MathUtils.clamp(globe.rotation.x + dy * 0.004, -0.8, 0.8)
          lastX = event.clientX
          lastY = event.clientY
          inactiveUntil = performance.now() + 2500
          render()
          return
        }
      }
      const up = () => {
        dragging = false
        inactiveUntil = performance.now() + 2500
      }
      const leave = () => {
        dragging = false
      }
      const lostContext = (event: Event) => {
        event.preventDefault()
        renderer.setAnimationLoop(null)
        setReady(false)
      }
      element.addEventListener('pointerdown', down)
      element.addEventListener('pointermove', move)
      element.addEventListener('pointerup', up)
      element.addEventListener('pointercancel', up)
      element.addEventListener('lostpointercapture', up)
      element.addEventListener('pointerleave', leave)
      renderer.domElement.addEventListener('webglcontextlost', lostContext)
      document.addEventListener('visibilitychange', playback)
      motion.addEventListener('change', playback)
      setReady(true)
      dispose = () => {
        observer.disconnect()
        resize.disconnect()
        renderer.setAnimationLoop(null)
        document.removeEventListener('visibilitychange', playback)
        motion.removeEventListener('change', playback)
        element.removeEventListener('pointerdown', down)
        element.removeEventListener('pointermove', move)
        element.removeEventListener('pointerup', up)
        element.removeEventListener('pointercancel', up)
        element.removeEventListener('lostpointercapture', up)
        element.removeEventListener('pointerleave', leave)
        renderer.domElement.removeEventListener('webglcontextlost', lostContext)
        const geometries = new Set<THREE.BufferGeometry>()
        const materials = new Set<THREE.Material>()
        scene.traverse((object) => {
          if (
            object instanceof THREE.Mesh ||
            object instanceof THREE.Line ||
            object instanceof THREE.Points
          ) {
            geometries.add(object.geometry)
            const list = Array.isArray(object.material) ? object.material : [object.material]
            list.forEach((material) => materials.add(material))
          }
        })
        geometries.forEach((geometry) => geometry.dispose())
        materials.forEach((material) => material.dispose())
        texture.dispose()
        renderer.dispose()
        renderer.domElement.remove()
      }
    }
    setup().catch(() => {
      if (!abort.signal.aborted) setReady(false)
    })
    return () => {
      abort.abort(new DOMException('Globe unmounted', 'AbortError'))
      dispose()
    }
  }, [])

  return (
    <div
      className={styles.scene}
      ref={host}
      data-ready={ready}
      role="img"
      aria-label="Interactive globe showing illustrative shipping connections across the world. Drag horizontally to rotate."
    ></div>
  )
}
