// 面朝 +Z。綁定後只改頭骨，髮型、臉和配件一起動，保留臉寬與身高。
export const chinLift = .045;
export function fitHead(head, back, up) {
  head.scale.z *= .85;
  head.position.z -= back;
  head.position.y += up;
}
