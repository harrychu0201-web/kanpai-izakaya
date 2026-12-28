// 室內採用戶外第一人稱的視野和拖曳倍率，步伐按碰撞後的實際位移計算。
export const EYE_FOV = 65, TURN = .005;
export function roomSteps() {
  let phase = 0, weight = 0;
  const offset = { side: 0, up: 0 };
  return (distance, dt) => {
    phase = (phase + Math.min(distance * Math.PI / 1.05, dt * 14)) % (2 * Math.PI);
    const target = Math.min(1, distance / Math.max(.001, 3 * dt));
    weight += (target - weight) * (1 - Math.exp(-dt * (target ? 13 : 16)));
    offset.up = -.017 * Math.cos(2 * phase) * weight;
    offset.side = .011 * Math.sin(phase) * weight;
    return offset;
  };
}
