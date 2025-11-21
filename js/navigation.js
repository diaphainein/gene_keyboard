// shifting focus on arrow events
const shiftFocus = (region, item) => {
    region[item].focus();
}

// handling arrow navigation
const handleArrowNav = (event, items, currentRegion) => {
    // current item count for arrow nav
    let currentItem = 0;
    // cases for arrow event codes
    if (
        event.code === 'ArrowRight' ||
        event.code === 'ArrowLeft'
    ) {
        // make things behave appropriately
        event.preventDefault();
        event.stopPropagation();
        // keeping track of items
        currentItem = items.indexOf(event.target);
        const lastItem = items.length - 1;
        const isFirst = currentItem === 0;
        const isLast = currentItem === lastItem;
        // navigating through arrows, go forward and backward
        if (event.code === 'ArrowRight') {
            currentItem = isLast ? 0 : currentItem + 1;
        } else if (event.code === 'ArrowLeft') {
            currentItem = isFirst ? lastItem : currentItem - 1;
        }
        // moving focus 
        shiftFocus(items, currentItem);
    }
}
// export arrow navigation
export {
    handleArrowNav
}