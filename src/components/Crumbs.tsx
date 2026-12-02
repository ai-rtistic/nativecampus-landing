/** 경로 표시 — 구조화 데이터 BreadcrumbList와 같은 항목 */
export function Crumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav className="crumbs" aria-label="경로">
      <a href="/">처음</a>
      {items.map((it, i) => (
        <span key={it.path}>
          <span aria-hidden="true">/ </span>
          {i === items.length - 1 ? <span aria-current="page">{it.name}</span> : <a href={it.path}>{it.name}</a>}
        </span>
      ))}
    </nav>
  )
}
