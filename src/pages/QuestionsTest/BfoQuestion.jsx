import QuestionBFP from "../components/BFP/QuestionBFP";
import * as DataBFP from "../services/data/DataBFP";
import { useState, useEffect } from "react";
import Title from "../components/Title";
import { useNavigate } from "react-router-dom";
import ButtonSubmit from "../components/ButtonSubmit";
import Layout from "./layout";
import "../styles/testes.css";
import { getCookie, setCookie } from "../../utils/cookiesUtils";
import { calculateResults } from "../../utils/calculationsUtils";
import { ArrowLeft } from "lucide-react";

export default function BfoQuestion() {
  const data = [...DataBFP.DataBFP];
  const navigate = useNavigate();
  const [dataValues, setDataValues] = useState(data);
  useEffect(() => {
    const coockieResponses = getCookie("BFP");
    if (coockieResponses) {
      const copyData = [...DataBFP.DataBFP];
      const cookie = coockieResponses;
      copyData.forEach((p, i) => {
        p.response = cookie[i];
        if (p.fator === -1) {
          p.result = 8 - p.response;
        } else {
          p.result = p.response;
        }
      });
      setDataValues(copyData);
    } else {
      // Inicializar respostas com 1 se não houver cookie
      const copyData = [...DataBFP.DataBFP];
      copyData.forEach((p, i) => {
        p.response = 1;
        if (p.fator === -1) {
          p.result = 8 - p.response;
        } else {
          p.result = p.response;
        }
      });
      setDataValues(copyData);
    }
  }, []);

  const handleTotalSelectedValueCalculation = () => {
    let hadNull = false;
    let responsesData = [];

    dataValues.forEach((p, i) => {
      if (p.response === undefined) {
        hadNull = true;
        setDataValues((prevState) => {
          const newState = [...prevState];
          newState[i].color = "error";
          return newState;
        });
      } else {
        responsesData.push(p.response);
        setDataValues((prevState) => {
          const newState = [...prevState];
          newState[i].color = "success";
          return newState;
        });
      }
    });
    if (hadNull) {
      alert("Por favor, responda todas as questões");
    } else {
      const results = calculateResults(dataValues);

      setCookie("BFP", responsesData, { expires: 365, sameSite: true });

      if (window !== undefined) {
        localStorage.setItem("BFP", JSON.stringify(results), { expires: 30 });
      }

      navigate("/BFPResult");
    }
  };

  const handleOnChange = (e, index, value) => {
    setDataValues((prevState) => {
      const newState = [...prevState];
      newState[index].response = value;
      newState[index].color = "success";
      if (newState[index].fator === -1) {
        newState[index].result = 8 - value;
      } else {
        newState[index].result = value;
      }

      return newState;
    });
  };

  return (
    <div className="testes-background">
      <Layout>
        <div className="container-principal-testes">
          <div className="flex justify-start mb-2 sticky top-3 z-50 max-w-[1000px] w-full">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center px-4 py-2 bg-white text-black border border-gray-300 rounded hover:bg-gray-100 min-w-[80px]"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar
            </button>
          </div>
          <Title
            title="BFP"
            instructions="Responda as perguntas de 1 a 7 com relação ao que você pensa a respeito das afirmativas."
            image={"/img/capas/bfp.png"}
          />
          {dataValues.map((p, i) => (
            <div key={i} className="card-pergunta">
              <QuestionBFP
                pergunta={`${i + 1}. ${p.pergunta}`}
                resposta={p.response}
                escala={p.escala}
                seriePercentil={p.seriePercentil}
                color={p.color}
                id={i}
                onChange={handleOnChange}
              />
            </div>
          ))}
          <hr className="my-4 border-gray-300" />
          <ButtonSubmit onClick={handleTotalSelectedValueCalculation} />
        </div>
      </Layout>
    </div>
  );
}
