import React from 'react';
import StaticPage from './StaticPage.jsx';
import html from './content/services.html?raw';

export default function Services() {
  return <StaticPage html={html} />;
}
