import React from 'react';
import StaticPage from './StaticPage.jsx';
import html from './content/about.html?raw';

export default function About() {
  return <StaticPage html={html} />;
}
