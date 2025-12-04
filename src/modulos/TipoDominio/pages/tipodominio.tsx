import { useObterTiposDominio } from "../controllers/tipodominio";

export const TipoDominioPage = () => {
  //const [page, setPage] = useState<number>(0);
  const { data: tiposDominioData, isLoading } = useObterTiposDominio();

  return <div>Tipo Dominio Page</div>;
};
