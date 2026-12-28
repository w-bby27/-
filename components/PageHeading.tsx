type Props = { title: string; text: string };

export function PageHeading({ title, text }: Props) {
  return (
    <div className="pt-10 pb-6 sm:pt-14">
      <h1 className="text-3xl font-bold sm:text-4xl">{title}</h1>
      <p className="mt-2 max-w-2xl text-lg text-muted">{text}</p>
    </div>
  );
}
