const page = ({ params }: { params: { idcomment: string; id: string } }) => {
  return (
    <div>
      <h1>
        Comment {params.idcomment} for {params.id}
      </h1>
    </div>
  );
};

export default page;
