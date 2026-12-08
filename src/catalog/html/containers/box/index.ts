import { HtmlContainer } from 'catalog/html/core/html-container'
import { viewPort } from 'catalog/html/core/primitives/view';
import { Port, TypePart } from 'core/types'

const flexRow: TypePart = { name: 'flex-row', type: 'flex flex-row' };
const flexCol: TypePart = { name: 'flex-col', type: 'flex flex-col' };

export const boxPort: TypePart = {
    name: 'class',
    type: [flexCol, flexRow]
}

export class BoxContainer extends HtmlContainer {
    constructor(port: Port = {}) {
        super(
            {
                name: 'box-container',
                type: [viewPort, boxPort]
            }
            , port)
    }
}


