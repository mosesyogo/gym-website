"use client";

import Image from "next/image";
import Link from "next/link";

import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
  FaFacebook,
  FaYoutube,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

import CustomButton from "./CustomButton";
import { motion, type Variants } from "framer-motion";

const footerContainerVariant: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      duration: 0.5,
      ease: "linear",
    },
  },
};

const footerItem: Variants = {
  hidden: { y: 20, opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.6, 0.3, 0.8],
    },
  },
};

const posts = [
  {
    title: "How to maintain perfect form after every workout",
    date: "March 10, 2026",
  },
  {
    title: "Best recovery tips for busy Nairobi professionals",
    date: "March 05, 2026",
  },
  {
    title: "Building lean muscle with limited equipment",
    date: "February 28, 2026",
  },
];

const gallery = ["david", "rosy", "matt", "sofia", "david", "rosy"];

const socials = [
  { icon: FaFacebook, label: "Facebook", href: "#" },
  { icon: FaXTwitter, label: "X", href: "#" },
  { icon: FaYoutube, label: "YouTube", href: "#" },
];

const Footer = () => {
  return (
    <footer className="bg-primary-300 pt-24">
      <div className="container mx-auto pb-24">
        <motion.div
          variants={footerContainerVariant}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="text-white grid grid-cols-1 xl:grid-cols-4 gap-x-8 gap-y-12"
        >
          {/* info */}
          <motion.div variants={footerItem} className="flex flex-col gap-4">
            <Link href="/">
              <Image
                src="/assets/img/logo.png"
                width={117}
                height={55}
                alt="FitPhysique logo"
              />
            </Link>
            <p className="max-w-sm">
              Your premier fitness destination in Nairobi. We help you build
              strength, confidence, and lasting healthy habits with expert
              coaching and modern equipment.
            </p>
            <ul className="flex flex-col gap-4">
              <li className="flex items-center gap-4">
                <FaMapMarkerAlt className="text-xl text-accent" />
                <span>Westlands, Nairobi, Kenya</span>
              </li>
              <li className="flex items-center gap-4">
                <FaPhoneAlt className="text-xl text-accent" />
                <span>+254 700 123 456</span>
              </li>
              <li className="flex items-center gap-4">
                <FaEnvelope className="text-xl text-accent" />
                <span>info@fitphysique.co.ke</span>
              </li>
            </ul>
          </motion.div>

          {/* blog */}
          <motion.div variants={footerItem}>
            <h4 className="h4 text-accent mb-4">Recent Blog Post</h4>
            <div className="flex flex-col gap-4">
              {posts.map((post) => (
                <div
                  key={post.title}
                  className="border-b border-dotted border-gray-400 last:border-none flex flex-col gap-3 pb-3 last:pb-0"
                >
                  <Link className="hover:text-accent transition-all" href="#">
                    <h5 className="h5 leading-snug">{post.title}</h5>
                  </Link>
                  <p className="text-gray-400 text-[12px] tracking-[3px] uppercase">
                    {post.date}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* gallery */}
          <motion.div variants={footerItem}>
            <h4 className="h4 text-accent mb-4">Gallery</h4>
            <div className="flex flex-wrap gap-2">
              {gallery.map((name, index) => (
                <Link href="#" key={index}>
                  <Image
                    src={`/assets/img/trainers/${name}.jpg`}
                    width={100}
                    height={100}
                    alt={`Gym photo ${index + 1}`}
                    className="w-[100px] h-[100px] object-cover"
                  />
                </Link>
              ))}
            </div>
          </motion.div>

          {/* newsletter */}
          <motion.div variants={footerItem}>
            <h4 className="h4 text-accent mb-4">Newsletter</h4>
            <div className="flex flex-col gap-4">
              <p>
                Subscribe to get the latest fitness tips, class updates, and
                exclusive offers from Fit Physique Nairobi.
              </p>
              <form className="flex flex-col gap-4">
                <input
                  type="email"
                  placeholder="Your email address"
                  aria-label="Email address"
                  className="h-[50px] bg-white outline-none border-none px-4 text-primary placeholder:text-gray-500 focus:ring-2 focus:ring-accent"
                />
                <CustomButton
                  containerStyles="w-[196px] h-[62px]"
                  text="Send"
                />
              </form>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* copyright */}
      <div className="text-white border-t border-white/20 pt-12 pb-24 md:pb-12">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <span>&copy; Copyright 2026 Fit Physique</span>
            <ul className="flex gap-4 text-xl md:mr-16 xl:mr-0">
              {socials.map((social) => (
                <li key={social.label}>
                  <Link
                    href={social.href}
                    aria-label={social.label}
                    className="text-white hover:text-accent transition-all"
                  >
                    <social.icon />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;