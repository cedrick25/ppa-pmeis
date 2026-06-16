import SelectBox from '../SelectBox';
import { quarterNames } from '../../../utils/date';

interface Props {
    rest?: any,
}

const QuarterDropdown = ({
    ...rest
}: Props) =>
    <SelectBox
        options={quarterNames}
        {...rest}
    />

export default QuarterDropdown;
