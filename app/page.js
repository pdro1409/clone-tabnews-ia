import { Suspense } from "react";
import Confetti from "./confetti";

async function getTotalContents() {
  try {
    const response = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?page=1&per_page=1&strategy=new",
      { cache: "no-store", signal: AbortSignal.timeout(3000) },
    );
    if (!response.ok) return null;
    const total = Number(response.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

async function TotalContents() {
  const total = await getTotalContents();

  return (
    <p>
      {total === null
        ? "Não foi possível carregar o total de conteúdos agora."
        : `${total.toLocaleString("pt-BR")} conteúdos publicados no TabNews.`}
    </p>
  );
}

export default function Home() {
  return (
    <>
      <Confetti />
      <h1>Em Construção</h1>
      <p>
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto.
      </p>
      <Suspense fallback={<p>Carregando o total de conteúdos…</p>}>
        <TotalContents />
      </Suspense>
      <p>
        <a href="https://www.tabnews.com.br">Acessar o TabNews oficial</a>
      </p>
    </>
  );
}
