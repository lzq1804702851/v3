<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const containerRef = ref<HTMLDivElement>()
let map: any = null
let rafId = 0
let rotateHandler: (() => void) | null = null

const militaryPoints = [
  { name: '艾森豪威尔号航母', lat: 26.3, lng: 51.2, type: 'carrier', color: '#00e676' },
  { name: '美军巴林基地', lat: 26.2, lng: 50.6, type: 'base', color: '#00e676' },
  { name: '以色列特拉维夫', lat: 32.1, lng: 34.8, type: 'capital', color: '#40c4ff' },
  { name: '伊朗德黑兰', lat: 35.7, lng: 51.4, type: 'capital', color: '#ff5252' },
  { name: '伊朗伊斯法罕', lat: 32.7, lng: 51.7, type: 'missile', color: '#ff5252' },
  { name: '也门萨那(胡塞)', lat: 15.4, lng: 44.2, type: 'missile', color: '#ff8a80' },
  { name: '黎巴嫩贝鲁特(真主党)', lat: 33.9, lng: 35.5, type: 'missile', color: '#ff8a80' },
  { name: '加沙地带', lat: 31.4, lng: 34.3, type: 'conflict', color: '#ffc107' },
  { name: '阿联酋达夫拉基地', lat: 24.4, lng: 54.7, type: 'base', color: '#00e676' },
  { name: '约旦安曼', lat: 31.9, lng: 35.9, type: 'base', color: '#40c4ff' },
  { name: '伊拉克巴格达', lat: 33.3, lng: 44.4, type: 'conflict', color: '#ffc107' },
  { name: '叙利亚大马士革', lat: 33.5, lng: 36.3, type: 'conflict', color: '#ffc107' },
]

const strikeRoutes = [
  { name: '伊朗→以色列 (弹道导弹)', points: [[35.7, 51.4], [33.0, 45.0], [32.1, 34.8]], color: '#ff5252' },
  { name: '也门→红海 (反舰导弹)', points: [[15.4, 44.2], [18.0, 40.0], [20.0, 38.5]], color: '#ff8a80' },
  { name: '美军补给线', points: [[24.4, 54.7], [26.2, 50.6], [26.3, 51.2]], color: '#00e676' },
]

onMounted(() => {
  if (!containerRef.value) return

  const mars3d = (window as any).mars3d
  const Cesium = (window as any).Cesium
  if (!mars3d || !Cesium) return

  // 设置 Cesium 静态资源路径为本地
  Cesium.buildModuleUrl.setBaseUrl('/lib/cesium/')

  map = new mars3d.Map(containerRef.value, {
    scene: {
      center: { lat: 26.5, lng: 56.5, alt: 3500000, heading: 0, pitch: -90 },
      showSun: true,
      showMoon: false,
      showSkyBox: true,
      showSkyAtmosphere: true,
      fog: false,
      globe: {
        depthTestAgainstTerrain: false,
        showGroundAtmosphere: true,
        enableLighting: false,
        baseColor: '#1a3a5c',
      },
      cameraController: {
        minimumZoomDistance: 500,
        maximumZoomDistance: 20000000,
        enableRotate: true,
        enableTranslate: true,
        enableTilt: true,
        enableZoom: true,
      },
      showBaseMap: false,
    },
    control: {
      baseLayerPicker: false,
      sceneModePicker: false,
      homeButton: false,
      fullscreenButton: false,
      navigationHelpButton: false,
      animation: false,
      timeline: false,
      geocoder: false,
      infoBox: false,
      selectionIndicator: false,
      compass: false,
      distanceLegend: false,
      locationBar: false,
      contextmenu: { hasDefault: false },
    },
    basemaps: [],
    terrain: { show: false },
  })

  // 使用 ArcGIS World Imagery 卫星影像（无需 API key）
  const imageryProvider = new Cesium.UrlTemplateImageryProvider({
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    maximumLevel: 19,
    tilingScheme: new Cesium.WebMercatorTilingScheme(),
  })
  map.scene.imageryLayers.addImageryProvider(imageryProvider)
  const credit = containerRef.value.querySelector('.cesium-viewer-bottom')
  if (credit) credit.remove()

  addMilitaryMarkers(mars3d, Cesium)
  addStrikeRoutes(mars3d, Cesium)
  addRangeCircles(mars3d, Cesium)
  startRotation(mars3d, Cesium)
})

function addMilitaryMarkers(mars3d: any, Cesium: any) {
  if (!map) return

  const graphicLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayer)

  militaryPoints.forEach((point) => {
    const size = point.type === 'capital' ? 10 : point.type === 'carrier' ? 12 : 8

    const graphic = new mars3d.graphic.PointEntity({
      position: [point.lng, point.lat],
      style: {
        pixelSize: size,
        color: point.color,
        outlineColor: Cesium.Color.WHITE.withAlpha(0.3),
        outlineWidth: 1,
        scaleByDistance: new Cesium.NearFarScalar(1000000, 1.5, 10000000, 0.5),
      },
      attr: { name: point.name, type: point.type },
    })
    graphicLayer.addGraphic(graphic)

    if (point.type === 'capital' || point.type === 'carrier' || point.type === 'missile') {
      const label = new mars3d.graphic.LabelEntity({
        position: [point.lng, point.lat],
        style: {
          text: point.name,
          font_size: 11,
          font_family: 'Microsoft YaHei',
          color: point.color,
          outline: true,
          outlineColor: Cesium.Color.BLACK.withAlpha(0.7),
          outlineWidth: 2,
          pixelOffsetY: -18,
          scaleByDistance: new Cesium.NearFarScalar(1000000, 1.0, 8000000, 0.4),
          distanceDisplayCondition: new Cesium.DistanceDisplayCondition(0, 12000000),
        },
      })
      graphicLayer.addGraphic(label)
    }

    const isEnemy = point.color === '#ff5252' || point.color === '#ff8a80'
    const isWarning = point.color === '#ffc107'
    if (isEnemy || isWarning) {
      const pulseColor = isEnemy ? Cesium.Color.RED.withAlpha(0.15) : Cesium.Color.YELLOW.withAlpha(0.1)
      const ellipse = new mars3d.graphic.EllipseEntity({
        position: [point.lng, point.lat],
        style: {
          semiMinorAxis: point.type === 'missile' ? 150000 : 100000,
          semiMajorAxis: point.type === 'missile' ? 150000 : 100000,
          material: mars3d.MaterialUtil.createMaterialProperty(mars3d.MaterialType.CircleWave, {
            color: pulseColor,
            speed: isEnemy ? 10 : 6,
            count: 2,
          }),
        },
      })
      graphicLayer.addGraphic(ellipse)
    }
  })
}

function addStrikeRoutes(mars3d: any, Cesium: any) {
  if (!map) return

  const graphicLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayer)

  strikeRoutes.forEach((route) => {
    const positions = route.points.map((p) => [p[1], p[0]])
    const isHostile = route.color === '#ff5252' || route.color === '#ff8a80'

    const polyline = new mars3d.graphic.PolylineEntity({
      positions: positions,
      style: {
        width: isHostile ? 2 : 1.5,
        material: isHostile
          ? mars3d.MaterialUtil.createMaterialProperty(mars3d.MaterialType.PolylineDash, {
              color: Cesium.Color.fromCssColorString(route.color).withAlpha(0.6),
              dashLength: 16,
            })
          : Cesium.Color.fromCssColorString(route.color).withAlpha(0.4),
        clampToGround: false,
      },
    })
    graphicLayer.addGraphic(polyline)

    if (isHostile) {
      const arrowLine = new mars3d.graphic.PolylineEntity({
        positions: positions,
        style: {
          width: 1,
          material: mars3d.MaterialUtil.createMaterialProperty(mars3d.MaterialType.PolylineTrail, {
            color: Cesium.Color.fromCssColorString(route.color).withAlpha(0.8),
            speed: 5,
          }),
          clampToGround: false,
        },
      })
      graphicLayer.addGraphic(arrowLine)
    }
  })
}

function addRangeCircles(mars3d: any, Cesium: any) {
  if (!map) return

  const graphicLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayer)

  const rangeCircle = new mars3d.graphic.EllipseEntity({
    position: [51.4, 35.7],
    style: {
      semiMinorAxis: 2000000,
      semiMajorAxis: 2000000,
      material: Cesium.Color.RED.withAlpha(0.03),
      outline: true,
      outlineColor: Cesium.Color.RED.withAlpha(0.15),
      outlineWidth: 1,
    },
  })
  graphicLayer.addGraphic(rangeCircle)

  const ironDome = new mars3d.graphic.EllipseEntity({
    position: [34.8, 32.1],
    style: {
      semiMinorAxis: 200000,
      semiMajorAxis: 200000,
      material: Cesium.Color.GREEN.withAlpha(0.03),
      outline: true,
      outlineColor: Cesium.Color.GREEN.withAlpha(0.15),
      outlineWidth: 1,
    },
  })
  graphicLayer.addGraphic(ironDome)
}

function startRotation(mars3d: any, Cesium: any) {
  if (!map) return
  const camera = map.scene.camera
  let lastTime = Date.now()

  const animate = () => {
    if (!map) return
    const now = Date.now()
    const delta = (now - lastTime) / 1000
    lastTime = now
    camera.rotate(Cesium.Cartesian3.UNIT_Z, -0.001 * delta * 60)
    rafId = requestAnimationFrame(animate)
  }
  rafId = requestAnimationFrame(animate)
}

onUnmounted(() => {
  if (rafId) cancelAnimationFrame(rafId)
  map?.destroy()
  map = null
})
</script>

<template>
  <div ref="containerRef" class="mars3d-bg"></div>
</template>

<style scoped lang="scss">
.mars3d-bg {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: 0;
}
</style>
