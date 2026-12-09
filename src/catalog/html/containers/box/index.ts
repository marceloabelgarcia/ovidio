import { HtmlContainer } from 'catalog/html/core/html-container'
import { viewPort, ViewContainer } from 'catalog/html/core/primitives/view';
import { Port, TypePart } from 'core/types'

const flexRow: TypePart = { name: 'flex-row', type: 'flex flex-row border-4 border-green-500 gap-2 p-2' };
const flexCol: TypePart = { name: 'flex-col', type: 'flex flex-col border-4 border-orange-500 gap-2 p-2' };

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


export class BoxContainer2 extends HtmlContainer {
    constructor(port: Port = {}) {
 
        super(
            {
                name: 'box-container',
                type: [viewPort, boxPort]
            }
            , port)
    }
}


