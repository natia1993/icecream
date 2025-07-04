"use client";
import Link from "next/link";
import styles from "../styles/Header.module.css";
import Role from "../role/Role";
import { useRole } from "../context/RoleContext";

export default function Header() {
  const {
    click,
    setClick,
    activeComponent,
    setActiveComponent,
  } =
    useRole();

  const handleSecondClick =
    () => {
      // Toggle "second" as active component
      setActiveComponent(
        activeComponent ===
          "second"
          ? null
          : "second"
      );

      // Toggle click.header
      setClick(
        (
          prev
        ) => ({
          ...prev,
          header:
            !prev.header,
          description:
            false, // optional: ამ დროს სხვა გაითიშოს
        })
      );
    };

  const navLinks =
    [
      {
        href: "/product",
        label:
          "ისტორია",
      },
      {
        href: "/team",
        label:
          "გაყიდვების წერტილები",
      },
      {
        href: "/blog",
        label:
          "კონტაქტი",
      },
    ];

  const registryLinks =
    [
      {
        href: "/manager",
        label:
          "მენეჯერისთვის",
      },
      {
        href: "/administrator/registracia",
        label:
          "ადმინისტრატორისთვის",
      },
      {
        href: "/distributor",
        label:
          "დისტრიბუტორისთვის",
      },
      {
        href: "/gayidvebi",
        label:
          "გაყიდვების გუნდისთვის",
      },
    ];

  return (
    <>
      {/* Registry top bar */}
      <nav
        className="w-full bg-[#003A46]"
        role="navigation"
      >
        <ul
          className={`${styles.registry} flex gap-4 text-sm text-white p-4`}
        >
          {registryLinks.map(
            ({
              href,
              label,
            }) => (
              <li
                key={
                  href
                }
              >
                <Link
                  href={
                    href
                  }
                >
                  {
                    label
                  }
                </Link>
              </li>
            )
          )}
        </ul>
      </nav>

      {/* Main header */}
      <header
        className="bg-[#032426] text-white flex items-center justify-between px-4 md:px-12 h-[67px]"
        role="banner"
      >
        {/* Logo section */}
        <div className="text-2xl font-bold flex items-center gap-3">
          {/* Logo SVG */}
          <Link
            href="/"
            className={
              styles.glase
            }
          >
            გლასე
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-6 items-center text-sm">
          <div
            className={`${styles.product} flex items-center gap-1`}
          >
            <Link href="/">
              პროდუქცია
            </Link>
          </div>

          {navLinks.map(
            ({
              href,
              label,
            }) => (
              <Link
                key={
                  href
                }
                href={
                  href
                }
                className={
                  styles.product
                }
              >
                {
                  label
                }
              </Link>
            )
          )}

          <button
            onClick={
              handleSecondClick
            }
            className="bg-white text-[#032426] px-4 py-1 rounded hover:bg-gray-200 transition cursor-pointer"
          >
            შესვლა
          </button>
        </nav>

        {/* Role component toggle */}
        {click.header &&
          activeComponent ===
            "second" && (
            <div className="absolute top-[117px] right-2 z-50">
              <Role />
            </div>
          )}
      </header>
    </>
  );
}
