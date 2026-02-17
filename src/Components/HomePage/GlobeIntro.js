/**
 * Cesium.js Globe Intro Module
 *
 * Simplified, robust version: flies from space → India → Karnataka → Bengaluru → RV University.
 * Designed to avoid null viewer/camera issues and to always either play cleanly or fall back.
 */

export class GlobeIntro {
  constructor(options = {}) {
    this.destination = {
      longitude: options.longitude ?? 77.4987,
      latitude: options.latitude ?? 12.9237,
      name: options.name ?? "RV University",
    };

    this.waypoints = [
      {
        name: "Space View",
        longitude: 78.0,
        latitude: 22.0,
        altitude: 20000000,
        duration: 0,
        status: "Viewing Earth from space...",
      },
      {
        name: "Asia",
        longitude: 78.0,
        latitude: 22.0,
        altitude: 8000000,
        duration: 2,
        status: "Approaching Asia...",
      },
      {
        name: "India",
        longitude: 78.0,
        latitude: 20.0,
        altitude: 3000000,
        duration: 2,
        status: "Flying over India...",
      },
      {
        name: "Karnataka",
        longitude: 77.5,
        latitude: 14.5,
        altitude: 500000,
        duration: 1.5,
        status: "Descending to Karnataka...",
      },
      {
        name: "Bengaluru",
        longitude: 77.5946,
        latitude: 12.9716,
        altitude: 80000,
        duration: 1.5,
        status: "Approaching Bengaluru...",
      },
      {
        name: "RV University",
        longitude: this.destination.longitude,
        latitude: this.destination.latitude,
        altitude: 2000,
        duration: 2.5,
        status: "Arriving at RV University...",
        pitch: -45,
      },
    ];

    this.config = {
      onComplete: options.onComplete ?? (() => {}),
      onProgress: options.onProgress ?? (() => {}),
      containerId: options.containerId ?? "globe-container",
    };

    this.viewer = null;
    this.isPlaying = false;
    this.isLoaded = false;
    this.hasSkipped = false;

    // Using your token so imagery and terrain work
    this.accessToken =
      options.accessToken ??
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiIzMzE1NjdjZS0zMGJmLTQ0OWQtODc5Yy01YzdjMmExNmRmNTMiLCJpZCI6Mzc3NzE4LCJpYXQiOjE3NjgyMzMxNzB9.b3C1zEwHg-LBwtUwwh2snOv_ueDXliRK7vWBKpQ5MFM";
  }

  /**
   * Initialise Cesium viewer.
   * Returns true on success, false on any failure (no throws).
   */
  async init() {
    const container = document.getElementById(this.config.containerId);
    if (!container) {
      console.error("[Intro] Container not found:", this.config.containerId);
      return false;
    }

    if (typeof window.Cesium === "undefined") {
      console.error("[Intro] Cesium global not found");
      return false;
    }

    const Cesium = window.Cesium;

    try {
      this.config.onProgress(5, "Loading globe...");
      Cesium.Ion.defaultAccessToken = this.accessToken;

      // Create viewer with a minimal, stable configuration
      this.viewer = new Cesium.Viewer(container, {
        animation: false,
        baseLayerPicker: false,
        fullscreenButton: false,
        vrButton: false,
        geocoder: false,
        homeButton: false,
        infoBox: false,
        sceneModePicker: false,
        selectionIndicator: false,
        timeline: false,
        navigationHelpButton: false,
        navigationInstructionsInitiallyVisible: false,
        requestRenderMode: true,
        maximumRenderTimeChange: Infinity,
        msaaSamples: 1,
      });

      if (!this.viewer || !this.viewer.scene || !this.viewer.camera) {
        console.error("[Intro] Viewer/camera not ready after construction");
        return false;
      }

      // Soften quality slightly for smoother animation
      this.viewer.scene.globe.maximumScreenSpaceError = 2;
      this.viewer.scene.fog.enabled = false;
      this.viewer.scene.shadowMap.enabled = false;

      // Hide Cesium credits overlay
      const creditContainer = this.viewer.cesiumWidget?.creditContainer;
      if (creditContainer) {
        creditContainer.style.display = "none";
      }

      // Start from space
      const start = this.waypoints[0];
      this.viewer.camera.setView({
        destination: Cesium.Cartesian3.fromDegrees(
          start.longitude,
          start.latitude,
          start.altitude
        ),
        orientation: {
          heading: Cesium.Math.toRadians(0),
          pitch: Cesium.Math.toRadians(-90),
          roll: 0,
        },
      });

      this.isLoaded = true;
      this.config.onProgress(25, "Globe ready");
      return true;
    } catch (error) {
      console.error("[Intro] Cesium init failed", error);
      if (this.viewer && !this.viewer.isDestroyed?.()) {
        this.viewer.destroy();
      }
      this.viewer = null;
      return false;
    }
  }

  /**
   * Play the full zoom animation through all waypoints.
   */
  async play() {
    if (!this.viewer || !this.viewer.camera || !this.isLoaded || this.isPlaying) {
      console.warn("[Intro] Cannot play (viewer not ready or already playing)");
      return;
    }

    const Cesium = window.Cesium;
    this.isPlaying = true;
    this.hasSkipped = false;

    const totalDuration = this.waypoints.reduce(
      (sum, wp) => sum + wp.duration,
      0
    );
    let elapsedDuration = 0;

    for (let i = 1; i < this.waypoints.length; i++) {
      if (this.hasSkipped || !this.viewer || !this.viewer.camera) break;

      const wp = this.waypoints[i];
      const progressPercent = 25 + (elapsedDuration / totalDuration) * 65;
      this.config.onProgress(Math.round(progressPercent), wp.status);

      await new Promise((resolve) => {
        this.viewer.camera.flyTo({
          destination: Cesium.Cartesian3.fromDegrees(
            wp.longitude,
            wp.latitude,
            wp.altitude
          ),
          orientation: {
            heading: Cesium.Math.toRadians(wp.heading ?? 0),
            pitch: Cesium.Math.toRadians(wp.pitch ?? -90),
            roll: 0,
          },
          duration: wp.duration,
          easingFunction: Cesium.EasingFunction.QUADRATIC_IN_OUT,
          complete: resolve,
          cancel: resolve,
        });
      });

      elapsedDuration += wp.duration;
    }

    if (!this.hasSkipped) {
      this.config.onProgress(100, "Arrived at RV University");
      this.isPlaying = false;
      // Small hold on final view so the GDG text appears AFTER the zoom completes
      await new Promise((r) => setTimeout(r, 900));
      this.config.onComplete();
    }
  }

  skip() {
    if (!this.viewer || !this.viewer.camera || this.hasSkipped) return;
    this.hasSkipped = true;
    this.isPlaying = false;
    try {
      this.viewer.camera.cancelFlight();
    } catch {
      // ignore
    }
    this.config.onProgress(100, "Skipped");
    this.config.onComplete();
  }

  destroy() {
    if (this.viewer && !this.viewer.isDestroyed?.()) {
      this.viewer.destroy();
    }
    this.viewer = null;
    this.isLoaded = false;
    this.isPlaying = false;
  }

  static isDeviceCapable() {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
    if (!gl) return false;

    const memory = navigator.deviceMemory;
    if (memory && memory < 2) return false;

    const cores = navigator.hardwareConcurrency;
    if (cores && cores < 2) return false;

    return true;
  }
}

