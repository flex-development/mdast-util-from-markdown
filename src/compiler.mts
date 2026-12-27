/**
 * @file compiler
 * @module mdast-util-from-markdown/compiler
 */

import createCompiler from '@flex-development/mark-compiler/tree'
import type * as tree from '@flex-development/mark/tree'
import type {
  CompileContext,
  Extension,
  Options
} from '@flex-development/mdast-util-from-markdown'
import {
  blockquote,
  code,
  definition,
  emphasis,
  hardBreak,
  heading,
  html,
  image,
  inlineCode,
  link,
  list,
  listItem,
  paragraph,
  strong,
  thematicBreak
} from '@flex-development/mdast-util-from-markdown/creators'
import {
  enterdata,
  enterlistitemvalue,
  enterlistordered,
  enterreference,
  exitatxheadingsequence,
  exitautolinkemail,
  exitautolinkprotocol,
  exitcharacterreference,
  exitcharacterreferencemarker,
  exitcharacterreferencevalue,
  exitcodefenced,
  exitcodefencedfence,
  exitcodefencedfenceinfo,
  exitcodefencedfencemeta,
  exitcodeindented,
  exitcodetext,
  exitdata,
  exitdefinitiondestinationstring,
  exitdefinitionlabelstring,
  exitdefinitiontitlestring,
  exithardbreak,
  exithtml,
  exitimage,
  exitlabel,
  exitlabeltext,
  exitlineending,
  exitlink,
  exitreferencestring,
  exitresource,
  exitresourcedestinationstring,
  exitresourcetitlestring,
  exitsetextheading,
  exitsetextheadinglinesequence,
  exitsetextheadingtext
} from '@flex-development/mdast-util-from-markdown/handles'
import { toString } from 'mdast-util-to-string'
import preprocess from './preprocess.mts'
import takeExtension from './take-extension.mts'

export default compiler

/**
 * Create an mdast compiler.\
 * The compiler only understands complete buffering, not streaming.\
 * It is intended to be used once.
 *
 * The compiler can consume event streams produced by `micromark`,
 * as well as compatible event streams produced by parsers built with `mark`.
 *
 * > 👉 **Note**: Native `micromark` tokenization contexts do not support
 * > `mark`'s `SerializeOptions`.\
 * > Event handlers intended to work with both ecosystems should use the boolean
 * > serialization option when expanding tabs.
 *
 * @see {@linkcode Options}
 * @see {@linkcode tree.Compile}
 *
 * @this {void}
 *
 * @param {Options | null | undefined} [options]
 *  The configuration options
 * @return {tree.Compile}
 *  The mdast compiler
 */
function compiler(
  this: void,
  options?: Options | null | undefined
): tree.Compile {
  /**
   * The event compilation context.
   *
   * @const {CompileContext} context
   */
  const context: CompileContext = createCompiler({
    extensions,
    from: options?.from,
    serializeNode: toString,
    takeExtension
  })

  return context.compile

  /**
   * Create the base mdast extension.
   *
   * @this {void}
   *
   * @param {tree.Opener} opener
   *  Create an `enter` event handler
   * @param {tree.Closer} closer
   *  Create an `exit` event handler
   * @param {tree.Buffer} buffer
   *  Start capturing output into a `fragment`
   * @return {Extension}
   *  The base extension
   */
  function extension(
    this: void,
    opener: tree.Opener,
    closer: tree.Closer,
    buffer: tree.Buffer
  ): Extension {
    return {
      canContainEols: [
        'emphasis',
        'fragment',
        'heading',
        'paragraph',
        'strong'
      ],
      enter: {
        atxHeading: opener(heading),
        autolink: opener(link),
        autolinkEmail: enterdata,
        autolinkProtocol: enterdata,
        blockQuote: opener(blockquote),
        characterEscape: enterdata,
        characterReference: enterdata,
        codeFenced: opener(code),
        codeFencedFenceInfo: buffer,
        codeFencedFenceMeta: buffer,
        codeFlowValue: enterdata,
        codeIndented: opener(code, buffer),
        codeText: opener(inlineCode, buffer),
        codeTextData: enterdata,
        data: enterdata,
        definition: opener(definition),
        definitionDestinationString: buffer,
        definitionLabelString: buffer,
        definitionTitleString: buffer,
        emphasis: opener(emphasis),
        hardBreakEscape: opener(hardBreak),
        hardBreakTrailing: opener(hardBreak),
        htmlFlow: opener(html, buffer),
        htmlFlowData: enterdata,
        htmlText: opener(html, buffer),
        htmlTextData: enterdata,
        image: opener(image),
        label: buffer,
        link: opener(link),
        listItem: opener(listItem),
        listItemValue: enterlistitemvalue,
        listOrdered: opener(list, enterlistordered),
        listUnordered: opener(list),
        paragraph: opener(paragraph),
        reference: enterreference,
        referenceString: buffer,
        resourceDestinationString: buffer,
        resourceTitleString: buffer,
        setextHeading: opener(heading),
        strong: opener(strong),
        thematicBreak: opener(thematicBreak)
      },
      exit: {
        atxHeading: closer(),
        atxHeadingSequence: exitatxheadingsequence,
        autolink: closer(),
        autolinkEmail: exitautolinkemail,
        autolinkProtocol: exitautolinkprotocol,
        blockQuote: closer(),
        characterEscapeValue: exitdata,
        characterReference: exitcharacterreference,
        characterReferenceMarkerHexadecimal: exitcharacterreferencemarker,
        characterReferenceMarkerNumeric: exitcharacterreferencemarker,
        characterReferenceValue: exitcharacterreferencevalue,
        codeFenced: closer(exitcodefenced),
        codeFencedFence: exitcodefencedfence,
        codeFencedFenceInfo: exitcodefencedfenceinfo,
        codeFencedFenceMeta: exitcodefencedfencemeta,
        codeFlowValue: exitdata,
        codeIndented: closer(exitcodeindented),
        codeText: closer(exitcodetext),
        codeTextData: exitdata,
        data: exitdata,
        definition: closer(),
        definitionDestinationString: exitdefinitiondestinationstring,
        definitionLabelString: exitdefinitionlabelstring,
        definitionTitleString: exitdefinitiontitlestring,
        emphasis: closer(),
        hardBreakEscape: closer(exithardbreak),
        hardBreakTrailing: closer(exithardbreak),
        htmlFlow: closer(exithtml),
        htmlFlowData: exitdata,
        htmlText: closer(exithtml),
        htmlTextData: exitdata,
        image: closer(exitimage),
        label: exitlabel,
        labelText: exitlabeltext,
        lineEnding: exitlineending,
        link: closer(exitlink),
        listItem: closer(),
        listOrdered: closer(),
        listUnordered: closer(),
        paragraph: closer(),
        referenceString: exitreferencestring,
        resource: exitresource,
        resourceDestinationString: exitresourcedestinationstring,
        resourceTitleString: exitresourcetitlestring,
        setextHeading: closer(exitsetextheading),
        setextHeadingLineSequence: exitsetextheadinglinesequence,
        setextHeadingText: exitsetextheadingtext,
        strong: closer(),
        thematicBreak: closer()
      },
      preprocess
    }
  }

  /**
   * Create a collection of mdast extensions.
   *
   * @this {void}
   *
   * @param {tree.Opener} opener
   *  Create an `enter` event handler
   * @param {tree.Closer} closer
   *  Create an `exit` event handler
   * @param {tree.Buffer} buffer
   *  Start capturing output into a `fragment`
   * @return {tree.ExtensionList}
   *  The collection of extensions
   */
  function extensions(
    this: void,
    opener: tree.Opener,
    closer: tree.Closer,
    buffer: tree.Buffer
  ): tree.ExtensionList {
    const { mdastExtensions } = options ?? {}
    return [extension(opener, closer, buffer), ...(mdastExtensions ?? [])]
  }
}
