import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

function splitText(text) {
    if (text.length <= 500) {
        return [text, ''];
    }

    let index = text.indexOf(' ', 100);

    if (index === -1) {
        index = 500;
    }

    const parte1 = text.substring(0, index);
    const parte2 = text.substring(index).trim();

    return [parte1, parte2];
}

export function AccordionShowMore({ data }) {
    const newText = splitText(data);

    return (
        <Accordion type="single" collapsible className="w-full text-white ">
            <AccordionItem value="item-1">
                <AccordionTrigger>{newText[0]}</AccordionTrigger>
                <AccordionContent>{newText[1]}</AccordionContent>
            </AccordionItem>
        </Accordion>
    );
}
