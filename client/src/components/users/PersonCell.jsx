function PersonCell({ person }) {
  return (
    <>
      <p className="font-medium">{person.name}</p>
      <p className="text-muted-foreground">{person.email}</p>
    </>
  );
}

export default PersonCell;
