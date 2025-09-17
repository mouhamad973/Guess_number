const page = ({ params }: { params: { slug: string[] } }) => {
  if (params.slug?.length === 1) {
    return <h1>Bienvenue sur {params.slug[0]}</h1>;
  }
  return <h1>Viewing shop</h1>;
};

export default page;
