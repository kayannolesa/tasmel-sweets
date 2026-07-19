export function Toast({ flavor }) {
  return (
    <div id="toast" className={flavor ? 'show' : ''} role="status" aria-live="polite">
      {flavor && (
        <>
          <b>{flavor}</b> selected — finish your order below
        </>
      )}
    </div>
  )
}
