import React, { useState, useEffect } from "react";
import "./Announcement.css";

const announcements = [
  "FREE SHIPPING ON ALL ORDERS",
  "GET 20% OFF ON YOUR FIRST ORDER",
  "Premium Quality Clothing Crafted for Everyday Comfort.",
  "Spend $250+ and receive an exclusive handcrafted gift from RAFTAAR."
];

const AnnouncementBar = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex(index => (index + 1) % announcements.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="announcement-bar">
      <p>{announcements[index]}</p>
    </div>
  );
};

export default AnnouncementBar;