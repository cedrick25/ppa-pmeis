import SelectBox from '../../components/partials/SelectBox';
import { quarters } from '../../utils/date';

interface Props {
    rest?: any,
}

const QuarterDropdown = ({
    ...rest
}: Props) => 
    <SelectBox
        options={quarters}
        {...rest}
    />

export default QuarterDropdown;
