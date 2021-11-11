import SelectBox from '../../components/partials/SelectBox';
import { generateYears } from '../../utils/date';

interface Props {
    rest?: any,
}

export default ({
    ...rest
}: Props) => 
    <SelectBox
        options={generateYears()}
        {...rest}
    />
