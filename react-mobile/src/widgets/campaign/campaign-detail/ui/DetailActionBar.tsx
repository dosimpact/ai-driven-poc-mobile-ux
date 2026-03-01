import { Button } from '@/components/ui/button'

interface DetailActionBarProps {
  onCancel: () => void
  onSave: () => void
  isSaveDisabled: boolean
  isSaving: boolean
}

function DetailActionBar({
  onCancel,
  onSave,
  isSaveDisabled,
  isSaving,
}: DetailActionBarProps) {
  return (
    <div className="sticky bottom-0 -mx-4 border-t bg-background/95 px-4 py-3 backdrop-blur">
      <div className="flex gap-2">
        <Button
          type="button"
          variant="outline"
          className="flex-1"
          onClick={onCancel}
          disabled={isSaving}
        >
          취소
        </Button>
        <Button
          type="button"
          className="flex-1"
          onClick={onSave}
          disabled={isSaveDisabled || isSaving}
        >
          {isSaving ? '저장 중...' : '저장'}
        </Button>
      </div>
    </div>
  )
}

export { DetailActionBar }
