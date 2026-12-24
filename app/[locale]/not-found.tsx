import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap section notfound">
      <p className="eyebrow">404</p>
      <h1 className="h2">الصفحة غير موجودة · Page not found</h1>
      <p className="lead">
        <Link className="link" href="/ar">الرئيسية</Link> · <Link className="link" href="/en">Home</Link>
      </p>
    </section>
  );
}
