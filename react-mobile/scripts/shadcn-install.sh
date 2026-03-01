#!/usr/bin/env bash

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"
LOG_FILE="${PROJECT_ROOT}/.shadcn-components.log"

DRY_RUN=0
BATCH_SIZE=10

while [[ $# -gt 0 ]]; do
  case "$1" in
    --dry-run)
      DRY_RUN=1
      shift
      ;;
    --batch-size)
      if [[ $# -lt 2 ]]; then
        echo "--batch-size requires a numeric value" >&2
        exit 1
      fi
      BATCH_SIZE="$2"
      shift 2
      ;;
    *)
      echo "Unknown option: $1" >&2
      echo "Usage: $0 [--dry-run] [--batch-size <1..20>]" >&2
      exit 1
      ;;
  esac
done

if ! [[ "${BATCH_SIZE}" =~ ^[0-9]+$ ]] || [[ "${BATCH_SIZE}" -lt 1 ]]; then
  echo "Invalid --batch-size value: ${BATCH_SIZE}" >&2
  exit 1
fi

mapfile -t COMPONENT_MANIFEST <<'EOF'
accordion|1|pnpm dlx shadcn@latest add accordion|필수 레이아웃/리스트 토글 패턴
alert|2|pnpm dlx shadcn@latest add alert|상태 알림
alert-dialog|3|pnpm dlx shadcn@latest add alert-dialog|모달 기반 경고
avatar|4|pnpm dlx shadcn@latest add avatar|아바타 표시
badge|5|pnpm dlx shadcn@latest add badge|상태/카테고리 태그
breadcrumb|6|pnpm dlx shadcn@latest add breadcrumb|경로 탐색
button|7|pnpm dlx shadcn@latest add button|기본 액션 버튼
card|8|pnpm dlx shadcn@latest add card|콘텐츠 카드
checkbox|9|pnpm dlx shadcn@latest add checkbox|폼 체크박스
dialog|10|pnpm dlx shadcn@latest add dialog|모달 다이얼로그
dropdown-menu|11|pnpm dlx shadcn@latest add dropdown-menu|컨텍스트 메뉴
input|12|pnpm dlx shadcn@latest add input|단일 텍스트 입력
label|13|pnpm dlx shadcn@latest add label|폼 라벨
popover|14|pnpm dlx shadcn@latest add popover|툴팁/오버레이 팝오버
select|15|pnpm dlx shadcn@latest add select|드롭다운 선택
tabs|16|pnpm dlx shadcn@latest add tabs|탭 인터페이스
textarea|17|pnpm dlx shadcn@latest add textarea|멀티라인 입력
tooltip|18|pnpm dlx shadcn@latest add tooltip|아이템 도움말
EOF

log() {
  local message="$1"
  printf '%s %s\n' "$(date '+%Y-%m-%d %H:%M:%S')" "${message}" >> "${LOG_FILE}"
}

run_command() {
  local command="$1"
  local component="$2"
  local order="$3"
  local batch="$4"

  log "[batch:${batch}] [order:${order}] start ${component}: ${command}"
  if [[ "${DRY_RUN}" == "1" ]]; then
    echo "[dry-run] ${command}"
    log "[batch:${batch}] [order:${order}] dry-run ${component}"
    return 0
  fi

  if (cd "${PROJECT_ROOT}" && eval "${command}") >> "${LOG_FILE}" 2>&1; then
    log "[batch:${batch}] [order:${order}] success ${component}"
    return 0
  fi

  log "[batch:${batch}] [order:${order}] failed ${component}"
  return 1
}

echo "[shadcn-install] manifest entries: ${#COMPONENT_MANIFEST[@]}" > "${LOG_FILE}"
echo "[shadcn-install] batch size: ${BATCH_SIZE}, dry-run: ${DRY_RUN}" >> "${LOG_FILE}"

for i in "${!COMPONENT_MANIFEST[@]}"; do
  IFS='|' read -r name order command notes <<< "${COMPONENT_MANIFEST[$i]}"
  batch=$(( i / BATCH_SIZE ))
  if ! run_command "${command}" "${name}" "${order}" "$(( batch + 1 ))"; then
    echo "[ERROR] installation failed at ${name} (${command})"
    echo "[ERROR] check log: ${LOG_FILE}"
    exit 1
  fi
done

log "[shadcn-install] all tasks completed successfully"
echo "[shadcn-install] completed"
