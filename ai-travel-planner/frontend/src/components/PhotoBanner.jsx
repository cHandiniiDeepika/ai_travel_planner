import PhotoAttribution from './PhotoAttribution';
import { getDestinationImageUrl } from '../data/destinations';

export default function PhotoBanner({ image, eyebrow, title, description, children }) {
  return (
    <header
      className="page-banner photo-banner"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(5, 29, 35, 0.91) 0%, rgba(8, 40, 46, 0.76) 48%, rgba(11, 45, 49, 0.25) 100%), url("${getDestinationImageUrl(image)}")`,
      }}
    >
      <div className="relative z-10 max-w-3xl">
        <p className="page-eyebrow">{eyebrow}</p>
        <h1 className="page-title">{title}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-white/85 md:text-base">{description}</p>
        {children}
      </div>
      {image && typeof image === 'object' && <PhotoAttribution attribution={image} overlay className="photo-banner-credit" />}
    </header>
  );
}
