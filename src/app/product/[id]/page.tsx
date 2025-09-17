export default function ProductDetails({ params }: { params: { id: string } }) {
  return <h1>Bienvenue sur la page: {params.id}</h1>;
}
