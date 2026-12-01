export const energyCoreVertexShader = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying float vDisplacement;

  // Simple 3D trigonometric wave displacement for organic quantum core pulse
  float quantumNoise(vec3 p) {
    return sin(p.x * 3.0 + uTime * 1.4) *
           cos(p.y * 3.0 - uTime * 1.1) *
           sin(p.z * 3.0 + uTime * 0.9);
  }

  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec3 pos = position;

    float mouseInfluence = (uMouse.x * pos.x + uMouse.y * pos.y) * 0.12;
    float displacement = quantumNoise(pos) * 0.14 + mouseInfluence * 0.25;
    vDisplacement = displacement;

    pos += normal * displacement;
    vPosition = pos;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

export const energyCoreFragmentShader = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying float vDisplacement;

  void main() {
    vec3 viewDir = normalize(vec3(0.0, 0.0, 1.0));
    float fresnel = pow(1.0 - abs(dot(normalize(vNormal), viewDir)), 2.4);

    vec3 deepNavy = vec3(0.03, 0.07, 0.18);
    vec3 electricCyan = vec3(0.13, 0.83, 0.93);
    vec3 violetGlow = vec3(0.66, 0.33, 0.97);

    float wave = 0.5 + 0.5 * sin(vPosition.y * 4.0 + uTime * 1.6 + vDisplacement * 8.0);
    vec3 baseColor = mix(deepNavy, electricCyan, wave * 0.65);
    vec3 finalColor = mix(baseColor, violetGlow, fresnel * 0.85);

    // Subtle energy core highlight
    finalColor += electricCyan * fresnel * 0.75;

    gl_FragColor = vec4(finalColor, 0.92);
  }
`;

export const quantumWaveVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uFrequency;
  uniform vec2 uMouse;
  varying vec2 vUv;
  varying float vElevation;

  void main() {
    vUv = uv;
    vec3 pos = position;

    float distToMouse = distance(uv, uMouse * 0.5 + 0.5);
    float slit1 = sin(distance(uv, vec2(0.38, 0.5)) * uFrequency * 12.0 - uTime * 3.0);
    float slit2 = sin(distance(uv, vec2(0.62, 0.5)) * uFrequency * 12.0 - uTime * 3.0);
    float ripple = sin(distToMouse * 18.0 - uTime * 4.0) * exp(-distToMouse * 3.0);

    float elevation = (slit1 + slit2) * 0.18 + ripple * 0.35;
    pos.z += elevation;
    vElevation = elevation;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

export const quantumWaveFragmentShader = /* glsl */ `
  varying vec2 vUv;
  varying float vElevation;

  void main() {
    vec3 lowColor = vec3(0.04, 0.06, 0.16);
    vec3 midColor = vec3(0.13, 0.83, 0.93);
    vec3 highColor = vec3(0.66, 0.33, 0.97);

    float t = clamp(vElevation * 1.4 + 0.5, 0.0, 1.0);
    vec3 color = mix(lowColor, midColor, smoothstep(0.0, 0.65, t));
    color = mix(color, highColor, smoothstep(0.6, 1.0, t));

    // Edge fade for clean floating plane look
    float edgeFade = smoothstep(0.0, 0.15, vUv.x) *
                     smoothstep(1.0, 0.85, vUv.x) *
                     smoothstep(0.0, 0.15, vUv.y) *
                     smoothstep(1.0, 0.85, vUv.y);

    gl_FragColor = vec4(color, edgeFade * 0.92);
  }
`;
