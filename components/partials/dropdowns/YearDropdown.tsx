import SelectBox from '../../../components/partials/SelectBox';
import { generateYears } from '../../../utils/date';

interface Props {
    rest?: any,
}

const YearDropdown = ({
    ...rest
}: Props) =>
    <SelectBox
        options={generateYears()}
        {...rest}
    />

export default YearDropdown;
