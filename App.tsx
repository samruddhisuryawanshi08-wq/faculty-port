import { useEffect, useState } from 'react';
import { ShowcaseHub } from './components/ShowcaseHub';
import { Template1Executive } from './components/Template1Executive';
import { Template2Editorial } from './components/Template2Editorial';
import { Template3IvyLeague, type Template3Page } from './components/Template3IvyLeague';
import { Template4TechInnovator, type Template4Page } from './components/Template4TechInnovator';

type RouteMatch =
  | { view: 'hub' }
  | { view: 'template1' }
  | { view: 'template2' }
  | { view: 'template3'; page: Template3Page }
  | { view: 'template4'; page: Template4Page };

function resolveRoute(pathname: string): RouteMatch {
  const clean = pathname.toLowerCase().replace(/\/+$/, '') || '/';

  if (clean === '/template1.html' || clean === '/template1') {
    return { view: 'template1' };
  }
  if (clean === '/template2.html' || clean === '/template2') {
    return { view: 'template2' };
  }
  if (clean === '/template3' || clean === '/template3/index.html') {
    return { view: 'template3', page: 'home' };
  }
  if (clean === '/template3/publications.html' || clean === '/template3/publications') {
    return { view: 'template3', page: 'publications' };
  }
  if (clean === '/template3/teaching.html' || clean === '/template3/teaching') {
    return { view: 'template3', page: 'teaching' };
  }
  if (clean === '/template3/contact.html' || clean === '/template3/contact') {
    return { view: 'template3', page: 'contact' };
  }
  if (clean === '/template4' || clean === '/template4/index.html') {
    return { view: 'template4', page: 'home' };
  }
  if (clean === '/template4/projects.html' || clean === '/template4/projects') {
    return { view: 'template4', page: 'projects' };
  }
  if (clean === '/template4/achievements.html' || clean === '/template4/achievements') {
    return { view: 'template4', page: 'achievements' };
  }
  if (clean === '/template4/contact.html' || clean === '/template4/contact') {
    return { view: 'template4', page: 'contact' };
  }
  return { view: 'hub' };
}

function getPageTitle(route: RouteMatch): string {
  switch (route.view) {
    case 'template1':
      return 'Dr. Rajesh Sharma — Modern Executive Portfolio';
    case 'template2':
      return 'Dr. Rajesh Sharma — Minimalist Editorial Monograph';
    case 'template3': {
      const names: Record<Template3Page, string> = {
        home: 'Home',
        publications: 'Publications',
        teaching: 'Teaching & Syllabi',
        contact: 'Contact & Office Hours',
      };
      return `${names[route.page]} | Dr. Rajesh Sharma — Ivy League Academic`;
    }
    case 'template4': {
      const names: Record<Template4Page, string> = {
        home: 'Overview',
        projects: 'Labs & Projects',
        achievements: 'Achievements & Patents',
        contact: 'Appointment Request',
      };
      return `${names[route.page]} | Rajesh Sharma.lab — Tech Innovator`;
    }
    default:
      return 'Academic & Faculty Portfolio Suite';
  }
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname);

  useEffect(() => {
    const onPopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const route = resolveRoute(pathname);

  useEffect(() => {
    document.title = getPageTitle(route);
  }, [route]);

  const navigate = (nextPath: string) => {
    if (nextPath !== window.location.pathname) {
      window.history.pushState({}, '', nextPath);
      setPathname(nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  if (route.view === 'template1') {
    return <Template1Executive onNavigate={navigate} />;
  }
  if (route.view === 'template2') {
    return <Template2Editorial onNavigate={navigate} />;
  }
  if (route.view === 'template3') {
    return <Template3IvyLeague page={route.page} onNavigate={navigate} />;
  }
  if (route.view === 'template4') {
    return <Template4TechInnovator page={route.page} onNavigate={navigate} />;
  }
  return <ShowcaseHub onNavigate={navigate} />;
}
