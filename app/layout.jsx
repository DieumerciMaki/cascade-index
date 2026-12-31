import "./style.css";
export const metadata = {
 title: "Cascade Index · CSS browser compatibility",
 description: "Compare desktop and mobile browser versions for CSS features. Check a declaration in your current browser or open the MDN reference.",
 alternates: { canonical: "https://dieumercimaki.github.io/cascade-index/" },
};
export const viewport = { themeColor: "#1f1825" };
export default function Layout({ children }) {
 return <html lang="en"><body>{children}</body></html>;
}
