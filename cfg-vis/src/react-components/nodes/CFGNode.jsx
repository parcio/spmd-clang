import { Handle } from "reactflow";
import PropTypes from 'prop-types';
import CodeSegment from "./CodeSegment";
import useStore from "../../store";
import { useShallow } from "zustand/react/shallow";

const dimensionsSelector = (state) => ({
    maxNodeHeight: state.maxNodeHeight,
    maxNodeWidth: state.maxNodeWidth,
});

function CFGNode( {id, data} ) {
    const { maxNodeHeight, maxNodeWidth } = useStore(useShallow(dimensionsSelector));

    return (
        <>
        <div className="cfg-node" style={{ maxHeight: `${maxNodeHeight}px`, maxWidth: `${maxNodeWidth}px` }}>
            <Handle type="target" />
            <div>
                <label htmlFor="name"><b>{ data.label }</b></label>
                { data.text?.length !== 0 && 
                    <div>
                        <CodeSegment id={id} text={data.text} maxHeight={maxNodeHeight} />
                    </div>
                }
            </div>
            <Handle type="source"/>
        </div>
        </>
    );
}

CFGNode.propTypes = {
    id: PropTypes.string.isRequired,
    data : PropTypes.shape({
        label : PropTypes.string.isRequired,
        text : PropTypes.array
    }),
};

export default CFGNode;