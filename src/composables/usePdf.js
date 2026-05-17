import * as pdfjsLib from "pdfjs-dist/build/pdf";
import * as pdfjsWorker from "pdfjs-dist/build/pdf.worker";

pdfjsLib.GlobalWorkerOptions.workerSrc = "pdfjs-dist/build/pdf.worker";

export function usePdf() {

    const loadPdf = async (pdf) => {
        try {
            return await pdfjsLib.getDocument({url: pdf, withCredentials: true}).promise;
        } catch (error) {
            console.error('Loading pdf error', error);
        } finally { }
    };

    const renderPage = async (pdf, pageNumber, canvasRef, scale = 1.5) => {
        try {
            const page = await pdf.getPage(pageNumber);
            const viewport = page.getViewport({ scale });
            const canvas = canvasRef;
            const context = canvas.getContext('2d');

            canvas.width = viewport.width;
            canvas.height = viewport.height;

            const renderContext = {
                canvasContext: context,
                viewport,
            };

            await page.render(renderContext).promise;
        } catch (error) {
            console.error('Render pdf page error', error);
        }
    };

    return {
        loadPdf,
        renderPage,
    };
}