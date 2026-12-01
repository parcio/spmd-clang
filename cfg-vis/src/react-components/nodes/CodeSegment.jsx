import PropTypes from 'prop-types';
import CodeLine from './CodeLine';

function CodeSegment({ text, maxHeight }) {

    return (
        <div className="code-segment" style={{ maxHeight: `${Math.max(0, maxHeight - 42)}px` }}>
            { text.length > 0 && 
                <table>
                    <tbody>
                        {text.map((line, key) => {
                            return <CodeLine line={line} key={key}/>
                        })}
                    </tbody>
                </table>
            }
        </div>
    );

}

CodeSegment.propTypes = {
    maxHeight: PropTypes.number.isRequired,
    text : PropTypes.arrayOf(PropTypes.shape({
        no : PropTypes.number.isRequired,
        content : PropTypes.string,
        functionCall : PropTypes.bool,
        functionNode : PropTypes.string
        }
    ))
}

export default CodeSegment;