"use client";

import { useEffect, useState } from "react";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { db } from "../firebase";
import type { ModelSource, PublicModel } from "./model-data";

type FirestoreModel = {
  title?: string; creator?: string; source?: ModelSource; sourceUrl?: string; imageUrl?: string;
  category?: string; summary?: string; featured?: boolean; published?: boolean;
};

function usePublishedModels(fallback: PublicModel[]) {
  const [models, setModels] = useState(fallback);
  useEffect(() => onSnapshot(query(collection(db, "models"), where("published", "==", true)), (snapshot) => {
    const live = snapshot.docs.map((document) => {
      const model = document.data() as FirestoreModel;
      return {
        title: model.title ?? "Untitled model", creator: model.creator ?? "Unknown creator",
        source: model.source ?? "MakerWorld", category: model.category ?? "Useful",
        url: model.sourceUrl ?? "#", image: model.imageUrl ?? "", summary: model.summary ?? "",
        featured: model.featured === true,
      };
    }).filter((model) => model.url !== "#" && model.image);
    const urls = new Set(live.map((model) => model.url));
    setModels([...live, ...fallback.filter((model) => !urls.has(model.url))]);
  }, () => setModels(fallback)), [fallback]);
  return models;
}

function imageSrc(image: string, basePath: string) {
  return image.startsWith("http") ? image : `${basePath}${image}`;
}

export function FeaturedModelGrid({ fallback, basePath }: { fallback: PublicModel[]; basePath: string }) {
  const models = usePublishedModels(fallback);
  const featured = models.filter((model) => "featured" in model && model.featured).slice(0, 6);
  const shown = featured.length ? featured : models.slice(0, 6);
  if (!shown.length) return <div className="models-empty"><span>Catalog ready</span><h3>Your first useful model will appear here.</h3><p>Add it from Makerix Admin to publish it instantly.</p></div>;
  return <div className="featured-models">{shown.map((model) => (
    <a className="featured-model" href={model.url} target="_blank" rel="noreferrer" key={model.url}>
      <img className="featured-photo" src={imageSrc(model.image, basePath)} alt={`${model.title} by ${model.creator}`} loading="lazy" />
      <span>{model.source} · CC0</span><h3>{model.title}</h3><p>by {model.creator}</p><b>View model ↗</b>
    </a>
  ))}</div>;
}

export function ModelLibrary({ fallback, basePath }: { fallback: PublicModel[]; basePath: string }) {
  const models = usePublishedModels(fallback);
  const sources: ModelSource[] = ["MakerWorld", "Printables", "Thingiverse"];
  if (!models.length) return <section className="library-empty shell"><span>Nothing published yet</span><h2>Start with a model<br />you genuinely find useful.</h2><p>New Firestore entries will appear here automatically.</p></section>;
  return <>{sources.map((source, sourceIndex) => {
    const sourceModels = models.filter((model) => model.source === source);
    return <section className="source-section shell" id={source.toLowerCase()} key={source}>
      <div className="source-heading"><p className="section-kicker"><span>0{sourceIndex + 1}</span> / {source}</p><p>{sourceModels.length} verified CC0 listings</p></div>
      <div className="library-grid">{sourceModels.map((model, index) => (
        <article className={`library-card source-${source.toLowerCase()}`} key={model.url}>
          <div className="library-card-top"><span>{model.category}</span><b>{String(index + 1).padStart(2, "0")}</b></div>
          <img className="model-photo" src={imageSrc(model.image, basePath)} alt={`${model.title} by ${model.creator}`} loading="lazy" />
          <p className="source-pill">{model.source} · CC0</p><h2>{model.title}</h2><p>{model.summary}</p>
          <div className="library-card-bottom"><span>by {model.creator}</span><a href={model.url} target="_blank" rel="noreferrer" aria-label={`View ${model.title} on ${model.source}`}>View model ↗</a></div>
        </article>
      ))}</div>
    </section>;
  })}</>;
}
