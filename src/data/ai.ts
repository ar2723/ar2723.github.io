// 사례의 AI 관여 표시(frontmatter ai·aiTool). 카드·대표 사례·사례 페이지가 같은 문구를 쓴다.
export type AiRole = "lead" | "partial" | "assist";

export const aiLabel: Record<AiRole, string> = {
  lead: "AI 구현",
  partial: "일부 AI 구현",
  assist: "AI 보조",
};

// 사례 페이지 제목 아래 한 줄: 누가 무엇을 했는지
export function aiNote(role: AiRole, tool?: string): string {
  const name = tool ?? "AI";
  return role !== "assist"
    ? `코드와 설정은 ${name}가 작성했습니다. 저는 요구사항과 방향을 정하고, 결과를 확인해 반영·운영했습니다.`
    : `작업은 제가 했고, ${name}는 개념 정리·원인 조사·검토를 돕는 데 썼습니다.`;
}
