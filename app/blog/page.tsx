import Link from "next/link";

export default function Blog() {
  return (
    <>
        <title>linda liu. blog</title>
        <p>silly unpolished ramble</p>
        <br />
        <br />
        <div>
            <p>
              <Link style={{ textDecoration: "underline" }} href="/blog/2026/12/12">2026.12.12</Link>
              &nbsp;&middot; &middot; &middot;
              saturday slop 0
            </p>
        </div>
    </>
  );
}