import { countries } from "@/app/_lib/countries";

async function SelectCountry({ defaultCountry, name, id, className }) {
  const selected = countries.find((c) => c.name === defaultCountry);

  const flag = selected?.flag ?? "";

  return (
    <select
      name={name}
      id={id}
      className={className}
      defaultValue={defaultCountry ? `${defaultCountry}%${flag}` : ""}
    >
      <option value="">Country</option>

      {countries.map((c) => (
        <option key={c.name} value={`${c.name}%${c.flag}`}>
          {c.flag} {c.name}
        </option>
      ))}
    </select>
  );
}

export default SelectCountry;
