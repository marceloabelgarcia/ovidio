import './style.css'
import { Widget } from 'core/widget'
import { AppContainer } from 'catalog/html/core/primitives/app'
import { ButtonExample } from 'catalog/html/widgets/button/example'
import { TextExample } from 'catalog/html/widgets/text/example'
import { HtmlExample } from 'catalog/html/widgets/html/example'
import { InputExample } from 'catalog/html/widgets/input/example'
import { RadioExample } from 'catalog/html/widgets/radio/example'
import { ToggleExample } from 'catalog/html/widgets/toggle/example'
import { SquareRoot } from '~/pipetree/catalog/example/square-root'

new Widget(new AppContainer(), [
  { child: TextExample },
  { child: HtmlExample },
  { child: ButtonExample },
  { child: InputExample },
  { child: RadioExample },
  { child: ToggleExample },
  { child: SquareRoot },
])
