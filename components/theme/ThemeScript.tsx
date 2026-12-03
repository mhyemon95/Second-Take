import type { ThemePreference } from "@/types/movie";

/**
 * Runs synchronously before paint to apply the resolved theme without flicker.
 * Priority: ?theme=dark|light URL param (dev/QA) -> persisted localStorage -> CMS siteSettings preference.
 */
export function ThemeScript({ defaultTheme }: { defaultTheme: ThemePreference }) {
  const code = `(function(){try{var p=new URLSearchParams(location.search).get("theme");var s=localStorage.getItem("second-take-theme");var d=${JSON.stringify(defaultTheme)};var t=(p==="dark"||p==="light")?p:(s==="dark"||s==="light")?s:d;if(t==="system"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}if(p==="dark"||p==="light"){localStorage.setItem("second-take-theme",p);}document.documentElement.setAttribute("data-theme",t);}catch(e){}})();`;
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
