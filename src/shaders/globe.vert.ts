const fragmentShader = `
uniform float uTime;
uniform vec3 uColor;
uniform float uOpacity;

varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewPosition;

void main() {
  vec3 normal = normalize(vNormal);
  vec3 viewDirection = normalize(vViewPosition);

  float longitudeCount = 34.0;

  float longitudePosition = fract(vUv.x * longitudeCount);
  float longitudeDistance = abs(longitudePosition - 0.5);

  float lineWidth = 0.018;

  float longitudeLine = 1.0 - smoothstep(
    lineWidth,
    lineWidth + 0.009,
    longitudeDistance
  );

  float latitudeFade = smoothstep(0.0, 0.12, vUv.y) *
                       (1.0 - smoothstep(0.88, 1.0, vUv.y));

  float fresnel = pow(
    1.0 - max(dot(normal, viewDirection), 0.0),
    1.8
  );

  float pulse = 0.82 + 0.18 * sin(
    uTime * 1.5 + vUv.y * 12.0 + vUv.x * 8.0
  );

  float lineIntensity = longitudeLine * latitudeFade * pulse;

  float edgeGlow = fresnel * 0.45;

  float alpha = max(lineIntensity, edgeGlow * longitudeLine);

  alpha *= uOpacity;

  if (alpha < 0.025) {
    discard;
  }

  vec3 finalColor = uColor * (0.65 + lineIntensity * 0.8 + edgeGlow);

  gl_FragColor = vec4(finalColor, alpha);
}
`;

export default fragmentShader;