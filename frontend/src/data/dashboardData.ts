import type { DashboardData } from "@/types/dashboard";
import dashboardJson from "./dashboard_output.json";

// ID da pasta raiz onde o Python está salvando o JSON no Drive do Bitrix24
// Lembre-se de substituir este número pelo ID real que você descobriu!
const FOLDER_ID = "907496"; 

export const fetchDashboard = async (): Promise<DashboardData> => {
  return new Promise((resolve, reject) => {
    
    // Verifica se estamos rodando dentro do Bitrix24 (em produção)
    const bx24 = (window as any).BX24;
    
    if (typeof window !== "undefined" && bx24) {
      // 1. Busca os arquivos dentro da pasta do Drive
      bx24.callMethod(
        "disk.folder.getchildren",
        { id: FOLDER_ID },
        (result: any) => {
          if (result.error()) {
            console.error("Erro ao buscar pasta no Drive:", result.error());
            return reject(result.error());
          }

          const files = result.data();
          const jsonFile = files.find((f: any) => f.NAME === "dashboard_output.json");

          if (!jsonFile) {
            return reject(new Error("Arquivo dashboard_output.json não encontrado no Drive."));
          }

          // 2. Pega o link interno de download do arquivo
          bx24.callMethod(
            "disk.file.get",
            { id: jsonFile.ID },
            (fileResult: any) => {
              if (fileResult.error()) {
                console.error("Erro ao pegar link do arquivo:", fileResult.error());
                return reject(fileResult.error());
              }
              
              const downloadUrl = fileResult.data().DOWNLOAD_URL;

              // 3. Faz o download do conteúdo JSON e resolve a Promise
              fetch(downloadUrl)
                .then((res) => {
                  if (!res.ok) throw new Error("Falha ao baixar o JSON do Drive");
                  return res.json();
                })
                .then((data) => resolve(data as DashboardData))
                .catch((err) => reject(err));
            }
          );
        }
      );
    } else {
      // AMBIENTE LOCAL (Fora do Bitrix24):
      // Retorna o JSON estático para não quebrar o seu "npm run dev"
      console.warn("⚠️ BX24 não detectado. Carregando dados estáticos (Local).");
      resolve(dashboardJson as unknown as DashboardData);
    }
  });
};