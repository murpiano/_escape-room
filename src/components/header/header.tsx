import { isDemo } from '../../services/demo-storage';
import { Logo } from './logo';
import { MainNav } from './main-nav';
import { SideNav } from './side-nav';

function Header(): JSX.Element {
  return (
    <>
      {isDemo && <aside className="container"><p>Учебная демонстрация. Бронирования сохраняются только в этом браузере. Вход: guest@example.com / demo123. Не вводите личные данные.</p></aside>}
      <header className="header">
        <div className="container container--size-l">
          <Logo />
          <MainNav />
          <SideNav />
        </div>
      </header>
    </>
  );
}

export { Header };
