use std::collections::HashMap;

struct Frequency<'a> {
    id: &'a str,
    count: usize,
}

pub fn both(input: String) -> (usize, usize) {
    let mut id_count: HashMap<&str, usize> = HashMap::new();

    let mut x: Option<Frequency> = None;
    let mut y: Option<Frequency> = None;
    let mut z: Option<Frequency> = None;
    let mut u: Option<Frequency> = None;
    let mut v: Option<Frequency> = None;
    let mut w: Option<Frequency> = None;
    let mut left: usize = 0;
    let mut right: usize;
    let mut byte_index: usize = 0;

    for c in input.chars() {
        if c == '\n' {
            right = byte_index;
            let id = &input[left..right];
            let current_count = id_count.get(id).unwrap_or(&0) + 1;
            id_count.insert(id, current_count);
            if x.is_none()
                || (x.as_ref().unwrap().id == id)
                || (current_count > x.as_ref().unwrap().count)
            {
                if y.is_some() && y.as_ref().unwrap().id == id {
                    y = x;
                } else if z.is_some() && z.as_ref().unwrap().id == id {
                    z = y;
                    y = x;
                }
                x = Some(Frequency {
                    id: id,
                    count: current_count,
                });
            } else if y.is_none()
                || (y.as_ref().unwrap().id == id)
                || (current_count > y.as_ref().unwrap().count)
            {
                if z.is_some() && z.as_ref().unwrap().id == id {
                    z = y;
                }
                y = Some(Frequency {
                    id,
                    count: current_count,
                })
            } else if z.is_none()
                || (z.as_ref().unwrap().id == id)
                || (current_count > z.as_ref().unwrap().count)
            {
                z = Some(Frequency {
                    id,
                    count: current_count,
                })
            }
            if w.is_none()
                || (w.as_ref().unwrap().id == id)
                || (current_count < w.as_ref().unwrap().count)
            {
                if v.is_some() && v.as_ref().unwrap().id == id {
                    v = w;
                } else if u.is_some() && u.as_ref().unwrap().id == id {
                    u = v;
                    v = w;
                }
                w = Some(Frequency {
                    id: id,
                    count: current_count,
                });
            } else if v.is_none()
                || (v.as_ref().unwrap().id == id)
                || (current_count < v.as_ref().unwrap().count)
            {
                if u.is_some() && u.as_ref().unwrap().id == id {
                    u = v;
                }
                v = Some(Frequency {
                    id,
                    count: current_count,
                })
            } else if u.is_none()
                || (u.as_ref().unwrap().id == id)
                || (current_count < u.as_ref().unwrap().count)
            {
                u = Some(Frequency {
                    id,
                    count: current_count,
                })
            }
            byte_index += c.len_utf8();
            left = byte_index;
        } else {
            byte_index += c.len_utf8();
        }
    }

    let part1 = x.unwrap().id.parse::<usize>().unwrap()
        * y.unwrap().id.parse::<usize>().unwrap()
        * z.unwrap().id.parse::<usize>().unwrap();
    let part2 = u.unwrap().id.parse::<usize>().unwrap()
        * v.unwrap().id.parse::<usize>().unwrap()
        * w.unwrap().id.parse::<usize>().unwrap();
    return (part1, part2);
}
