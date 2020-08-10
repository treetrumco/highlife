import format from "date-fns/format";

export const getVideoTitle = (title: string): string => {
    if (title[0].match(/\d/)) {
        const dateString = Date.parse(title);
        if (dateString) {
            return format(dateString, "do MMMM yyyy");
        }
    }
    return title;
};
