import { NavLink, Outlet } from 'react-router-dom'

function Layout() {
  return (
    <div>
      <header>
        <nav style={{ display: 'flex', gap: '16px' }}>
          <NavLink to="/" end>홈</NavLink>
          <NavLink to="/reviews" end>리뷰 목록</NavLink>
          <NavLink to="/reviews/new">리뷰 작성</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  )
}

export default Layout