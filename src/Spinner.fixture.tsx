import { Spinner, StatusMessage } from './index';

export default {
    default: <Spinner />,
    labelled: <Spinner label="Loading" />,
    'in a status message': <StatusMessage><Spinner />Searching 40 of 254</StatusMessage>,
};
