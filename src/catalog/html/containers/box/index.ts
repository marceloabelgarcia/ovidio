import { HtmlContainer } from 'catalog/html/core/html-container'
import { viewContainer } from 'catalog/html/core/primitives/view';
import { className } from 'catalog/html/core/type-part'
import { Port, TypePart } from 'core/types'

export const flexRow = { name: 'flex-row', type: 'flex flex-row border-4 border-green-500 gap-2 p-2' } satisfies TypePart;
export const flexCol = { name: 'flex-col', type: 'flex flex-col border-4 border-orange-500 gap-2 p-2' } satisfies TypePart;

export const boxClass = {
    name: className.name,
    type: [flexCol, flexRow]
} satisfies TypePart

export const boxContainer = {
    name: 'box-container',
    type: [...viewContainer.type, boxClass]
} satisfies TypePart

export class BoxContainer extends HtmlContainer {
    constructor(port: Port = {}) {
        super(boxContainer, port)
    }
}
