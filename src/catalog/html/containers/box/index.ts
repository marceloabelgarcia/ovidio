import { Port, TypePart } from 'core/types'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { className } from 'catalog/html/core/type-part'
import { viewContainer } from 'catalog/html/primitives/view';

export const flexRow = { name: 'flex-row', type: 'flex flex-row gap-2 p-2' } satisfies TypePart;
export const flexCol = { name: 'flex-col', type: 'flex flex-col gap-2 p-2' } satisfies TypePart;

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
