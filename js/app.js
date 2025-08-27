/*
 * Main application script for the Comparing Quantities app.
 *
 * This file defines the App component along with helper
 * functions and data-driven page rendering.  The app uses the
 * custom mini-react implementation provided by ``mini-react.js`` to
 * construct UI elements using ``React.createElement`` and to manage
 * state via ``React.useState`` and ``React.useEffect``.  All text
 * content is pulled from the ``AppText`` object defined in
 * ``data.js``.  Navigation between pages is linear; clicking on
 * buttons or arrows will move forwards or backwards through the
 * sequence.  When the final page is reached the app loops back to
 * the beginning.
 */

(function () {
  // The design resolution used for the layout.  The entire app
  // container will be scaled relative to these dimensions to
  // maintain a fixed 16:9 aspect ratio across different screen
  // sizes.  Changing these values will require updating the CSS
  // classes to match.
 

  /**
   * Compute the appropriate scaling factor based on the current
   * window size.  The factor is the minimum ratio between the
   * viewport dimensions and the design dimensions.  Using the
   * minimum preserves the aspect ratio and ensures the UI fits
   * entirely within the viewport without cropping.
   */
  function computeScale() {
    const wScale = window.innerWidth / DESIGN_WIDTH;
    const hScale = window.innerHeight / DESIGN_HEIGHT;
    return Math.min(wScale, hScale);
  }

  /**
   * Renders a single page based on the index provided.  Each
   * returned value is a React element constructed with
   * ``React.createElement``.  Navigation callbacks are passed in
   * through the ``handlers`` object and attached to onClick
   * properties of interactive elements.  When adding new pages or
   * altering the UI ensure that the markup remains consistent with
   * the CSS classes defined in ``styles.css``.
   *
   * @param {number} idx - The page index (0‑based)
   * @param {Object} handlers - Handlers for navigation actions
   * @returns {Object} React element tree for the page
   */
  function renderPage(idx, handlers, texts, answers) {
    switch (idx) {
      case 0: {
        const t = texts.page1;
        return React.createElement(
          'div',
          { id: 'page1', className: 'page' },
          React.createElement(
            'div',
            { className: 'start-screen-container' },
            React.createElement('h1', null, t.title),
            React.createElement('p', null, t.line1),
            React.createElement('p', null, t.line2),
            React.createElement('p', null, t.line3),
            React.createElement(
              'button',
              { className: 'start-button', onClick: handlers.next },
              t.startButton
            )
          )
        );
      }
      case 1: {
        const t = texts.page2;
        return React.createElement(
          'div',
          { id: 'page2', className: 'page' },
          React.createElement(
            'div',
            { className: 'question-screen-container' },
            // Top bar
            React.createElement(
              'div',
              { className: 'top-bar' },
              React.createElement('p', null, t.topBar)
            ),
            // Main content
            React.createElement(
              'div',
              { className: 'main-content' },
              React.createElement(
                'div',
                { className: 'question-box' },
                React.createElement('p', { className: 'question-text' }, t.question_line1),
                React.createElement('p', { className: 'question-text' }, t.question_line2),
                React.createElement('h2', { className: 'main-question' }, t.main_question)
              ),
              React.createElement(
                'div',
                { className: 'options-box' },
                React.createElement('p', null, t.options_title),
                React.createElement(
                  'button',
                  { className: 'option-button', onClick: handlers.next },
                  t.option_A
                ),
                React.createElement(
                  'button',
                  { className: 'option-button', onClick: handlers.next },
                  t.option_B
                )
              )
            ),
            // Bottom bar
            React.createElement(
              'div',
              { className: 'bottom-bar' },
              React.createElement(
                'div',
                { className: 'nav-arrow left', onClick: handlers.prev },
                '◀'
              ),
              React.createElement('p', null, t.bottomBar),
              React.createElement(
                'div',
                { className: 'nav-arrow right', onClick: handlers.next },
                '▶'
              )
            )
          )
        );
      }
      case 2: {
        const t = texts.page3;
        return React.createElement(
          'div',
          { id: 'page3', className: 'page' },
          React.createElement(
            'div',
            { className: 'info-reveal-container' },
            React.createElement('h2', { className: 'info-header' }, t.header),
            React.createElement(
              'div',
              { className: 'bus-cards-container' },
              // Bus A card
              React.createElement(
                'div',
                { className: 'bus-card' },
                // Use a placeholder path for the Bus A capacity image.  Replace
                // ``assets`` with the actual path when
                // integrating assets.
                React.createElement('img', { src: 'assets/bus_A_capacity.png', alt: 'Bus A with 36 seats' }),
                React.createElement('p', { className: 'caption-blue' }, t.busA_caption1),
                React.createElement('p', { className: 'caption-yellow-green' }, t.busA_caption2)
              ),
              // Bus B card
              React.createElement(
                'div',
                { className: 'bus-card' },
                React.createElement('img', { src: 'assets/bus_B_capacity.png', alt: 'Bus B with 20 seats' }),
                React.createElement('p', { className: 'caption-blue' }, t.busB_caption1),
                React.createElement('p', { className: 'caption-yellow-green' }, t.busB_caption2)
              )
            ),
            React.createElement('p', { className: 'concept-sentence' }, t.concept),
            React.createElement(
              'button',
              { className: 'next-button', onClick: handlers.next },
              t.nextButton
            )
          )
        );
      }
      case 3: {
        const t = texts.page4;
        return React.createElement(
          'div',
          { id: 'page4', className: 'page' },
          React.createElement(
            'div',
            { className: 'fill-bus-container' },
            React.createElement('h2', { className: 'fill-bus-header' }, t.header),
            React.createElement(
              'div',
              { className: 'panels-container' },
              // Panel left (Bus A)
              React.createElement(
                'div',
                { className: 'panel-left' },
                React.createElement(
                  'div',
                  { className: 'panel-header-chip' },
                  React.createElement('span', null, 'Bus A'),
                  ' ' + t.busA_chip
                ),
                React.createElement('img', { className: 'bus-graphic-large', src: 'assets/bus_A_empty.png', alt: 'Top-down view of empty Bus A' })
              ),
              // Panel right (Bus B)
              React.createElement(
                'div',
                { className: 'panel-right' },
                React.createElement(
                  'div',
                  { className: 'panel-header-chip' },
                  React.createElement('span', null, 'Bus B'),
                  ' ' + t.busB_chip
                ),
                React.createElement('img', { className: 'bus-graphic-small', src: 'assets/bus_B_empty.png', alt: 'Top-down view of empty Bus B' })
              ),
              // Action column
              //just add a highlight button instead! 
              React.createElement(
    'div',
    { className: 'action-column' },
    React.createElement(
        'button',
        { className: 'fill-bus-button highlight', onClick: handlers.next },
        t.fillButton
    )
)
            ),
            // Bottom bar
            React.createElement(
              'div',
              { className: 'bottom-bar' },
              React.createElement(
                'div',
                { className: 'nav-arrow left', onClick: handlers.prev },
                '◀'
              ),
              React.createElement('p', null, t.bottomBar),
              React.createElement(
                'div',
                { className: 'nav-arrow right', onClick: handlers.next },
                '▶'
              )
            )
          )
        );
      }
      case 4: {
        const t = texts.page5;
        return React.createElement(
          'div',
          { id: 'page5', className: 'page' },
          React.createElement(
            'div',
            { className: 'fill-bus-container' },
            React.createElement('h2', { className: 'fill-bus-header' }, t.header),
            React.createElement(
              'div',
              { className: 'panels-container' },
              // Panel left (Bus A filled)
React.createElement(
  'div',
  { className: 'panel-left' },
  React.createElement(
    'div',
    { className: 'panel-header-chip' },
    React.createElement('span', null, 'Bus A'),
    ' ' + t.busA_chip
  ),
  React.createElement(
    'div',
    { className: 'bus-result-area' },
    React.createElement('p', { className: 'standing-label' }, t.standingLabel),
    // This new container will correctly position the roster next to the bus
    React.createElement(
      'div',
      { className: 'bus-and-roster-row' },
      React.createElement('img', { className: 'bus-graphic-large', src: 'assets/bus_A_filled.png', alt: 'Top-down view of filled Bus A with 4 kids standing' }),
      React.createElement(
        'div',
        { className: 'roster-column' },
        React.createElement('img', { src: 'assets/roster_40_kids.gif', alt: 'Roster of 40 kids' })
      )
    )
  )
),
              // Panel right (Bus B empty)
              React.createElement(
                'div',
                { className: 'panel-right' },
                React.createElement(
                  'div',
                  { className: 'panel-header-chip' },
                  React.createElement('span', null, 'Bus B'),
                  ' ' + t.busB_chip
                ),
                React.createElement('img', { className: 'bus-graphic-small', src: 'assets/bus_B_empty.png', alt: 'Top-down view of empty Bus B' })
              ),
              // Action column (Fill Bus B)
              React.createElement(
    'div',
    { className: 'action-column' },
    React.createElement(
        'button',
        { className: 'fill-bus-button highlight', onClick: handlers.next },
        t.fillButton
    )
)
            ),
            // Bottom bar
            React.createElement(
              'div',
              { className: 'bottom-bar' },
              React.createElement(
                'div',
                { className: 'nav-arrow left', onClick: handlers.prev },
                '◀'
              ),
              React.createElement('p', null, t.bottomBar),
              React.createElement(
                'div',
                { className: 'nav-arrow right', onClick: handlers.next },
                '▶'
              )
            )
          )
        );
      }
      case 5: {
        const t = texts.page6;
        return React.createElement(
          'div',
          { id: 'page6', className: 'page' },
          React.createElement(
            'div',
            { className: 'fill-bus-container' },
            React.createElement('h2', { className: 'fill-bus-header' }, t.header),
            React.createElement(
              'div',
              { className: 'panels-container-final' },
              // Bus A panel
              React.createElement(
                'div',
                { className: 'panel-left final-panel' },
                React.createElement(
                  'div',
                  { className: 'panel-header-chip' },
                  React.createElement('span', null, 'Bus A'),
                  ' ' + t.busA_chip
                ),
                React.createElement(
                  'div',
                  { className: 'bus-result-area' },
                  React.createElement('p', { className: 'standing-label' }, t.busA_standing),
                  React.createElement('img', { className: 'bus-graphic-large', src: 'assets/bus_A_filled.png', alt: 'Filled Bus A' })
                )
              ),
              // Bus B panel
              React.createElement(
                'div',
                { className: 'panel-right final-panel' },
                React.createElement(
                  'div',
                  { className: 'panel-header-chip' },
                  React.createElement('span', null, 'Bus B'),
                  ' ' + t.busB_chip
                ),
                React.createElement(
                  'div',
                  { className: 'bus-result-area' },
                  React.createElement('p', { className: 'standing-label' }, t.busB_standing),
                  React.createElement('img', { className: 'bus-graphic-small', src: 'assets/bus_B_filled.png', alt: 'Filled Bus B' })
                )
              )
            ),
            // Bottom bar
            React.createElement(
              'div',
              { className: 'bottom-bar' },
              React.createElement(
                'div',
                { className: 'nav-arrow left', onClick: handlers.prev },
                '◀'
              ),
              React.createElement('p', null, t.bottomBar),
              React.createElement(
                'div',
                { className: 'nav-arrow right', onClick: handlers.next },
                '▶'
              )
            )
          )
        );
      }
      case 6: {
        const t = texts.page7;
        // Retrieve any existing answer state for this page (index 6).  When
        // ``answers[6]`` is present it contains the selected option and
        // whether that selection was correct.  This information is used
        // to conditionally render feedback and highlight the chosen
        // option.
        const answer = answers && answers[6];
        return React.createElement(
          'div',
          { id: 'page7', className: 'page' },
          React.createElement(
            'div',
            { className: 'question-screen-container' },
            // Top bar
            React.createElement(
              'div',
              { className: 'top-bar' },
              React.createElement('p', null, t.header)
            ),
            // Main content
            React.createElement(
              'div',
              { className: 'main-content final-question-layout' },
              // Bus A column
              React.createElement(
                'div',
                { className: 'bus-info-column' },
                React.createElement(
                  'div',
                  { className: 'panel-header-chip' },
                  React.createElement('span', null, 'Bus A'),
                  ' ' + t.busA_chip
                ),
                React.createElement('p', { className: 'standing-label final-question-standing' }, t.busA_standing),
                React.createElement('img', { className: 'bus-graphic-large', src: 'assets/bus_A_filled.png', alt: 'Filled Bus A' })
              ),
              // Bus B column
              React.createElement(
                'div',
                { className: 'bus-info-column' },
                React.createElement(
                  'div',
                  { className: 'panel-header-chip' },
                  React.createElement('span', null, 'Bus B'),
                  ' ' + t.busB_chip
                ),
                React.createElement('p', { className: 'standing-label final-question-standing' }, t.busB_standing),
                React.createElement('img', { className: 'bus-graphic-small', src: 'assets/bus_B_filled.png', alt: 'Filled Bus B' })
              ),
              // Options box
              React.createElement(
                'div',
                { className: 'options-box final-question-options' },
                React.createElement('p', null, t.options_title),
                React.createElement(
                  'button',
                {
                  className: 'option-button' + (answer && answer.selected === 'A' ? (answer.isCorrect ? ' selected-correct' : ' selected-incorrect') : ''),
                  onClick: () => handlers.selectOption(6, 'A', t.correctOption)
                },
                t.option_A
              ),
                React.createElement(
                'button',
                {
                  className: 'option-button' + (answer && answer.selected === 'B' ? (answer.isCorrect ? ' selected-correct' : ' selected-incorrect') : ''),
                  onClick: () => handlers.selectOption(6, 'B', t.correctOption)
                },
                t.option_B
              ),
              // Conditionally render feedback once an option has been selected
              answer
                ? React.createElement(
                    'div',
                    {
                      className:
                        'feedback-box ' +
                        (answer.isCorrect ? 'feedback-box-correct' : 'feedback-box-incorrect')
                    },
                    answer.isCorrect ? t.feedback_correct : t.feedback_incorrect
                  )
                : null
              )
            ),
            // Bottom bar
            React.createElement(
              'div',
              { className: 'bottom-bar' },
              React.createElement(
                'div',
                { className: 'nav-arrow left', onClick: handlers.prev },
                '◀'
              ),
              React.createElement('p', null, t.bottomBar),
              React.createElement(
                'div',
                { className: 'nav-arrow right', onClick: handlers.next },
                '▶'
              )
            )
          )
        );
      }
      case 7: {
        const t = texts.page8;
        return React.createElement(
          'div',
          { id: 'page8', className: 'page' },
          React.createElement(
            'div',
            { className: 'info-reveal-container' },
            React.createElement('h2', { className: 'info-header' }, t.header),
            React.createElement(
              'div',
              { className: 'bus-cards-container' },
              // Bus C card
              React.createElement(
                'div',
                { className: 'bus-card' },
                React.createElement('img', { src: 'assets/bus_C_capacity.png', alt: 'Bus C with 45 seats' }),
                React.createElement('p', { className: 'caption-blue' }, t.busC_caption1),
                React.createElement('p', { className: 'caption-yellow-green' }, t.busC_caption2)
              ),
              // Bus D card
              React.createElement(
                'div',
                { className: 'bus-card' },
                React.createElement('img', { src: 'assets/bus_D_capacity.png', alt: 'Bus D with 30 seats' }),
                React.createElement('p', { className: 'caption-blue' }, t.busD_caption1),
                React.createElement('p', { className: 'caption-yellow-green' }, t.busD_caption2)
              )
            ),
            React.createElement('p', { className: 'concept-sentence' }, t.concept),
            React.createElement(
              'button',
              { className: 'next-button', onClick: handlers.next },
              t.nextButton
            )
          )
        );
      }
      case 8: {
        const t = texts.page9;
        return React.createElement(
          'div',
          { id: 'page9', className: 'page' },
          React.createElement(
            'div',
            { className: 'fill-bus-container' },
            React.createElement('h2', { className: 'fill-bus-header' }, t.header),
            React.createElement(
              'div',
              { className: 'panels-container' },
              // Bus C empty
              React.createElement(
                'div',
                { className: 'panel-left' },
                React.createElement(
                  'div',
                  { className: 'panel-header-chip' },
                  React.createElement('span', null, 'Bus C'),
                  ' ' + t.busC_chip
                ),
                React.createElement('img', { className: 'bus-graphic-large', src: 'assets/bus_C_empty.png', alt: 'Top-down view of empty Bus C' })
              ),
              // Bus D empty
              React.createElement(
                'div',
                { className: 'panel-right' },
                React.createElement(
                  'div',
                  { className: 'panel-header-chip' },
                  React.createElement('span', null, 'Bus D'),
                  ' ' + t.busD_chip
                ),
                React.createElement('img', { className: 'bus-graphic-small', src: 'assets/bus_D_empty.png', alt: 'Top-down view of empty Bus D' })
              ),
              // Action column (Fill Bus C)
              React.createElement(
    'div',
    { className: 'action-column' },
    React.createElement(
        'button',
        { className: 'fill-bus-button highlight', onClick: handlers.next },
        t.fillButton
    )
)
            ),
            // Bottom bar
            React.createElement(
              'div',
              { className: 'bottom-bar' },
              React.createElement(
                'div',
                { className: 'nav-arrow left', onClick: handlers.prev },
                '◀'
              ),
              React.createElement('p', null, t.bottomBar),
              React.createElement(
                'div',
                { className: 'nav-arrow right', onClick: handlers.next },
                '▶'
              )
            )
          )
        );
      }
      case 9: {
        const t = texts.page10;
        return React.createElement(
          'div',
          { id: 'page10', className: 'page' },
          React.createElement(
            'div',
            { className: 'fill-bus-container' },
            React.createElement('h2', { className: 'fill-bus-header' }, t.header),
            React.createElement(
              'div',
              { className: 'panels-container' },
              // Bus C filled
              React.createElement(
                'div',
                { className: 'panel-left' },
                React.createElement(
                  'div',
                  { className: 'panel-header-chip' },
                  React.createElement('span', null, 'Bus C'),
                  ' ' + t.busC_chip
                ),
                React.createElement(
                  'div',
                  { className: 'bus-result-area' },
                  React.createElement('p', { className: 'standing-label' }, t.standingLabelC),
                  React.createElement('img', { className: 'bus-graphic-large', src: 'assets/bus_C_filled.png', alt: 'Filled Bus C' })
                )
              ),
              // Bus D empty
              React.createElement(
                'div',
                { className: 'panel-right' },
                React.createElement(
                  'div',
                  { className: 'panel-header-chip' },
                  React.createElement('span', null, 'Bus D'),
                  ' ' + t.busD_chip
                ),
                React.createElement('img', { className: 'bus-graphic-small', src: 'assets/bus_D_empty.png', alt: 'Top-down view of empty Bus D' })
              ),
              // Action column (Fill Bus D)
              React.createElement(
    'div',
    { className: 'action-column' },
    React.createElement(
        'button',
        { className: 'fill-bus-button highlight', onClick: handlers.next },
        t.fillButton
    )
)
            ),
            // Bottom bar
            React.createElement(
              'div',
              { className: 'bottom-bar' },
              React.createElement(
                'div',
                { className: 'nav-arrow left', onClick: handlers.prev },
                '◀'
              ),
              React.createElement('p', null, t.bottomBar),
              React.createElement(
                'div',
                { className: 'nav-arrow right', onClick: handlers.next },
                '▶'
              )
            )
          )
        );
      }
      case 10: {
        const t = texts.page11;
        return React.createElement(
          'div',
          { id: 'page11', className: 'page' },
          React.createElement(
            'div',
            { className: 'fill-bus-container' },
            React.createElement('h2', { className: 'fill-bus-header' }, t.header),
            React.createElement(
              'div',
              { className: 'panels-container' },
              // Bus C filled
              React.createElement(
                'div',
                { className: 'panel-left' },
                React.createElement(
                  'div',
                  { className: 'panel-header-chip' },
                  React.createElement('span', null, 'Bus C'),
                  ' ' + t.busC_chip
                ),
                React.createElement(
                  'div',
                  { className: 'bus-result-area' },
                  React.createElement('p', { className: 'standing-label' }, t.standingLabelC),
                  React.createElement('img', { className: 'bus-graphic-large', src: 'assets/bus_C_filled.png', alt: 'Filled Bus C' })
                )
              ),
              // Bus D partially filled
              React.createElement(
                'div',
                { className: 'panel-right' },
                React.createElement(
                  'div',
                  { className: 'panel-header-chip' },
                  React.createElement('span', null, 'Bus D'),
                  ' ' + t.busD_chip
                ),
                React.createElement(
                  'div',
                  { className: 'bus-result-area' },
                  React.createElement('p', { className: 'standing-label' }, t.standingLabelD),
                  React.createElement('img', { className: 'bus-graphic-small', src: 'assets/bus_D_filled.png', alt: 'Filled Bus D' })
                )
              ),
              // Action column (Fill Bus D again)
              React.createElement(
    'div',
    { className: 'action-column' },
    React.createElement(
        'button',
        { className: 'fill-bus-button highlight', onClick: handlers.next },
        t.fillButton
    )
)
            ),
            // Bottom bar
            React.createElement(
              'div',
              { className: 'bottom-bar' },
              React.createElement(
                'div',
                { className: 'nav-arrow left', onClick: handlers.prev },
                '◀'
              ),
              React.createElement('p', null, t.bottomBar),
              React.createElement(
                'div',
                { className: 'nav-arrow right', onClick: handlers.next },
                '▶'
              )
            )
          )
        );
      }
      case 11: {
        const t = texts.page12;
        const answer = answers && answers[11];
        return React.createElement(
          'div',
          { id: 'page12', className: 'page' },
          React.createElement(
            'div',
            { className: 'question-screen-container' },
            React.createElement(
              'div',
              { className: 'top-bar' },
              React.createElement('p', null, t.header)
            ),
            React.createElement(
              'div',
              { className: 'main-content final-question-layout' },
              // Bus C column
              React.createElement(
                'div',
                { className: 'bus-info-column' },
                React.createElement(
                  'div',
                  { className: 'panel-header-chip' },
                  React.createElement('span', null, 'Bus C'),
                  ' ' + t.busC_chip
                ),
                React.createElement('p', { className: 'standing-label final-question-standing' }, t.busC_standing),
                React.createElement('img', { className: 'bus-graphic-large', src: 'assets/bus_C_filled.png', alt: 'Filled Bus C' })
              ),
              // Bus D column
              React.createElement(
                'div',
                { className: 'bus-info-column' },
                React.createElement(
                  'div',
                  { className: 'panel-header-chip' },
                  React.createElement('span', null, 'Bus D'),
                  ' ' + t.busD_chip
                ),
                React.createElement('p', { className: 'standing-label final-question-standing' }, t.busD_standing),
                React.createElement('img', { className: 'bus-graphic-small', src: 'assets/bus_D_filled.png', alt: 'Filled Bus D' })
              ),
              // Options box with three options
              React.createElement(
                'div',
                { className: 'options-box final-question-options' },
                React.createElement('p', null, t.options_title),
                React.createElement(
                  'button',
                  {
                    className: 'option-button' + (answer && answer.selected === 'C' ? (answer.isCorrect ? ' selected-correct' : ' selected-incorrect') : ''),
                    onClick: () => handlers.selectOption(11, 'C', t.correctOption)
                  },
                  t.option_C
                ),
                React.createElement(
                  'button',
                  {
                    className: 'option-button' + (answer && answer.selected === 'D' ? (answer.isCorrect ? ' selected-correct' : ' selected-incorrect') : ''),
                    onClick: () => handlers.selectOption(11, 'D', t.correctOption)
                  },
                  t.option_D
                ),
                React.createElement(
                  'button',
                  {
                    className: 'option-button' + (answer && answer.selected === 'Equal' ? (answer.isCorrect ? ' selected-correct' : ' selected-incorrect') : ''),
                    onClick: () => handlers.selectOption(11, 'Equal', t.correctOption)
                  },
                  t.option_Equal
                ),
                answer
                  ? React.createElement(
                      'div',
                      {
                        className:
                          'feedback-box ' +
                          (answer.isCorrect ? 'feedback-box-correct' : 'feedback-box-incorrect')
                      },
                      answer.isCorrect ? t.feedback_correct : t.feedback_incorrect
                    )
                  : null
              )
            ),
            // Bottom bar
            React.createElement(
              'div',
              { className: 'bottom-bar' },
              React.createElement(
                'div',
                { className: 'nav-arrow left', onClick: handlers.prev },
                '◀'
              ),
              React.createElement('p', null, t.bottomBar),
              React.createElement(
                'div',
                { className: 'nav-arrow right', onClick: handlers.next },
                '▶'
              )
            )
          )
        );
      }
      case 12: {
        const t = texts.page13;
        return React.createElement(
          'div',
          { id: 'page13', className: 'page' },
          React.createElement(
            'div',
            { className: 'info-reveal-container' },
            React.createElement('h2', { className: 'info-header' }, t.header),
            // Show the correct feedback by default.  In a more
            // sophisticated app this could be conditional on the
            // option selected, but here navigation is predetermined.
            React.createElement('p', { className: 'concept-sentence' }, t.feedback_correct),
            React.createElement(
              'div',
              { className: 'bottom-bar' },
              React.createElement(
                'div',
                { className: 'nav-arrow left', onClick: handlers.prev },
                '◀'
              ),
              React.createElement('p', null, t.bottomBar),
              React.createElement(
                'div',
                { className: 'nav-arrow right', onClick: handlers.next },
                '▶'
              )
            )
          )
        );
      }
      case 13: {
        const t = texts.page14;
        return React.createElement(
          'div',
          { id: 'page14', className: 'page' },
          React.createElement(
            'div',
            { className: 'info-reveal-container' },
            React.createElement('h2', { className: 'info-header' }, t.header),
            React.createElement('p', { className: 'summary-line' }, t.summary_line1),
            React.createElement('p', { className: 'summary-line' }, t.summary_line2),
            React.createElement(
              'button',
              { className: 'start-button', onClick: handlers.startOver },
              t.restart_button
            )
          )
        );
      }
      default: {
        // Fallback: render nothing.
        return null;
      }
    }
  }

  /**
   * Root application component.  Maintains the current page index
   * and the scaling factor.  The ``scale`` state is updated in
   * response to window resize events via useEffect.  When the scale
   * changes the transform applied to the app container updates,
   * maintaining the correct aspect ratio.  Navigation handlers
   * update the page index based on user interaction.
   */
  function App() {
    const totalPages = 14;
    const [pageIndex, setPageIndex] = React.useState(0);
    const [scale, setScale] = React.useState(computeScale());

    // Update the scale whenever the window is resized and attach
    // keyboard listeners for arrow/enter navigation.  Multiple
    // responsibilities are handled within a single effect so they
    // share the same setup and teardown logic.
    React.useEffect(() => {
      function handleResize() {
        setScale(computeScale());
      }
      function handleKeyDown(event) {
        const key = event.key;
        if (key === 'ArrowRight' || key === 'ArrowDown' || key === 'Enter') {
          nextPage();
        } else if (key === 'ArrowLeft' || key === 'ArrowUp') {
          prevPage();
        }
      }
      // Initialise scale and attach listeners
      handleResize();
      window.addEventListener('resize', handleResize);
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        window.removeEventListener('resize', handleResize);
        window.removeEventListener('keydown', handleKeyDown);
      };
    }, []);

    // Navigation handlers
    function nextPage() {
      setPageIndex(prev => (prev + 1 >= totalPages ? 0 : prev + 1));
    }
    function prevPage() {
      setPageIndex(prev => (prev > 0 ? prev - 1 : 0));
    }
    function startOver() {
      setPageIndex(0);
    }

    // Track learner responses on the final question screens.  The
    // object keys are page indices (6 and 11) and the values are
    // objects with ``selected`` and ``isCorrect`` fields.
    const [answers, setAnswers] = React.useState({});

    /**
     * Handle option selection on the final question pages.  Records the
     * selected option and whether it matches the correct answer.
     *
     * @param {number} pageIdx - The page index (6 or 11)
     * @param {string} option - The option selected (e.g., 'A', 'B', 'C', 'D', 'Equal')
     * @param {string} correctOption - The correct option for the question
     */
    function handleOptionSelect(pageIdx, option, correctOption) {
      setAnswers(prev => ({
        ...prev,
        [pageIdx]: {
          selected: option,
          isCorrect: option === correctOption
        }
      }));
    }

    const handlers = {
      next: nextPage,
      prev: prevPage,
      startOver: startOver,
      selectOption: handleOptionSelect
    };

    // Language handling.  The current language code is stored in
    // state.  Changing the language triggers a re-render of the
    // entire app.  ``lang`` is defined globally in data.js and
    // contains the translations.
    const [currentLang, setCurrentLang] = React.useState('en');
    const texts = (typeof lang !== 'undefined' && lang[currentLang]) ? lang[currentLang] : AppText;

    // Generate the current page element, passing the language
    // specific text into the renderer.
    const pageElement = renderPage(pageIndex, handlers, texts, answers);

    // Build the language switcher UI.  Buttons are styled inline
    // here; you can add CSS classes in styles.css to customise the
    // appearance.  The active language is highlighted via the
    // ``active`` class.
    const languageCodes = [
      { code: 'en', label: 'EN' },
      { code: 'id', label: 'ID' },
     
    ];
    const languageSwitcher = React.createElement(
      'div',
      {
        className: 'language-switcher',
        style: {
          position: 'absolute',
          top: '10px',
          right: '10px',
          display: 'flex',
          gap: '0.5rem'
        }
      },
      ...languageCodes.map(item => {
        return React.createElement(
          'button',
          {
            className: 'lang-button' + (currentLang === item.code ? ' active' : ''),
            onClick: () => setCurrentLang(item.code),
            style: {
              padding: '4px 8px',
              fontSize: '0.8rem',
              borderRadius: '4px',
              border: '1px solid #ccc',
              cursor: 'pointer',
              backgroundColor: currentLang === item.code ? '#f3a953' : '#2d2d2d',
              color: currentLang === item.code ? 'black' : 'white'
            }
          },
          item.label
        );
      })
    );

    // Compose the app container with scaling applied.  Include both
    // the language switcher and the current page.  Using an array
    // allows multiple children to be appended without additional
    // wrappers.
    return React.createElement(
      'div',
      {
        id: 'app-container',
        style: {
          width: DESIGN_WIDTH + 'px',
          height: DESIGN_HEIGHT + 'px',
          transform: 'scale(' + scale + ')',
          transformOrigin: 'top left'
        }
      },
      languageSwitcher,
      pageElement
    );
  }

  // Global helpers required by the PRD.  These no-op functions can
  // be called from anywhere to immediately stop animations or
  // remove highlight/focus state.  If animations or focus logic are
  // added later, these functions should be expanded to clean up any
  // timers or CSS classes accordingly.
  window.killAnimation = function () {
    // Intentionally empty: the current app does not schedule any
    // continuous animations.  If you add animations tied to
    // requestAnimationFrame or setInterval, cancel them here.
  };
  window.killHighlight = function () {
    // Intentionally empty: focus and highlight states are managed
    // through CSS :focus and do not require imperative cleanup.  If
    // you implement custom highlight logic, reset it here.
  };

  // Initialise the app by rendering into the root element.  Wait
  // until DOMContentLoaded to ensure the root container exists.
  document.addEventListener('DOMContentLoaded', () => {
    const root = document.getElementById('root');
    if (root) {
      ReactDOM.render(App, root);
    }
  });
})();