import { apiConfigPortfolio } from "../config-api-portfolio";
import { PortfolioLang } from "../../models/portfolioDto";

export const portfolioService = {

    /**
     * Fetch the multilanguage portfolio data from DynamoDB.
     * The X-Name-Portal header is injected automatically by apiConfigPortfolio.
     */
    async getPortfolio(lang: PortfolioLang = 'es') {
        return await apiConfigPortfolio.get(`/portfolio/multilanguage/${lang}`);
    },
}
